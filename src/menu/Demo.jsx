import React, { useState, useEffect, useLayoutEffect, useRef, useMemo } from 'react';
import { flushSync } from 'react-dom';
import {
  Play,
  Pause,
  RotateCcw,
  SkipBack,
  SkipForward,
  Maximize2,
  Minimize2,
  ChevronRight,
} from 'lucide-react';
import { foodCopy } from './Delivery.jsx';
import Phone, { phoneWidth, phoneHeight } from './Phone.jsx';
import { Brand, lift } from './elements.jsx';
import {
  atTime,
  bill,
  scenes,
  offsets,
  chapters,
  clamp,
  duration,
  clock,
  ease,
  languages,
  money,
} from './journey.mjs';
import './studio.css';
import './mobile.css';

const params = new URLSearchParams(location.search);
const recording = params.get('record') === '1';
const initial = clamp(Number(params.get('t')) || 0, 0, duration);
const motion = matchMedia('(prefers-reduced-motion: reduce)');

function description(scene, choices, check) {
  const { slot, lang, swap, mode, open } = choices;
  if (choices.food !== undefined) return foodCopy[choices.food];
  if (scene.id === 'reserve' && slot)
    return [scene.title, 'Asha books a table for three at ' + slot + '.'];
  if (scene.id === 'answer' && lang) return ['Flavour in ' + languages[lang][1], scene.body];
  if (scene.id === 'language' && choices.fromLanguage && choices.fromLanguage !== 'en')
    return [scene.title, 'Meera can read the dish notes in five languages.'];
  if (scene.id === 'review' && swap)
    return [
      'The swap saves ₹50',
      'Asha chooses the grain bowl. With the booking offer the total is ' + money(check.total) + '.',
    ];
  if (['dish', 'equal', 'details'].includes(scene.id) && open >= 0) {
    const p = check.rows[open],
      isEqual = scene.id === 'equal';
    return [
      p.name + '’s share is ' + money(isEqual ? p.equal : p.share),
      isEqual
        ? 'The group divides the discounted bill equally.'
        : money(p.price) + ' for the main, ₹30 for lassi and ₹20 off.',
    ];
  }
  if (scene.id === 'details' && open === -1)
    return ['Choose a friend', 'Tap a name to see how the restaurant bill divides up.'];
  if (scene.id === 'equal' && swap)
    return ['An equal split', 'With the swap, each person pays about ₹192.'];
  if (scene.id === 'dish' && mode === 'dish')
    return ['Split by dish', 'Everyone pays for their own main and one third of the lassi.'];
  if (scene.id === 'payment' && mode === 'equal')
    return ['Pay an equal share', 'Meera has ' + money(check.rows[2].equal) + ' left to pay.'];
  if (scene.id === 'receipt' && swap)
    return [
      scene.title,
      'All three payments add up to ' + money(check.total) + '. The restaurant closes one bill.',
    ];
  return [scene.title, scene.body];
}

function ChapterBar({ index, ms, jump }) {
  return (
    <nav className="md-chapters" aria-label="Demo chapters">
      {chapters.map(({ name, start, end, index: step }, i) => (
        <button key={name} aria-current={i === index ? 'step' : undefined} onClick={() => jump(step)}>
          <span>
            <i style={{ transform: 'scaleX(' + clamp((ms - start) / (end - start)) + ')' }} />
          </span>
          {name}
        </button>
      ))}
    </nav>
  );
}
function Controls({ ms, index, playing, play, go, seek, restart, speed, setSpeed }) {
  const [wide, setWide] = useState(Boolean(document.fullscreenElement));
  useEffect(() => {
    function changed() {
      setWide(Boolean(document.fullscreenElement));
    }
    document.addEventListener('fullscreenchange', changed);
    return () => document.removeEventListener('fullscreenchange', changed);
  }, []);
  const mode = ms >= duration ? 'Replay' : playing ? 'Pause' : 'Play';
  return (
    <div className="md-controls" role="group" aria-label="Playback">
      <button className="ctrl-play" aria-label={mode + ' demo'} onClick={play}>
        {ms >= duration ? (
          <RotateCcw size={19} />
        ) : playing ? (
          <Pause size={18} fill="currentColor" />
        ) : (
          <Play size={18} fill="currentColor" />
        )}
      </button>
      <button
        className="md-skip"
        onClick={() => go(index - 1)}
        disabled={index === 0}
        aria-label="Previous scene"
      >
        <SkipBack size={17} />
      </button>
      <button
        className="md-skip"
        onClick={() => go(index + 1)}
        disabled={index === scenes.length - 1}
        aria-label="Next scene"
      >
        <SkipForward size={17} />
      </button>
      <time>{clock(ms)}</time>
      <input
        aria-label="Demo timeline"
        type="range"
        min={0}
        max={duration}
        value={Math.round(ms)}
        step={1}
        onChange={(e) => seek(+e.target.value)}
        style={{ '--fill': (ms * 100) / duration + '%' }}
        aria-valuetext={clock(ms) + ' of ' + clock(duration)}
      />
      <time>{clock(duration)}</time>
      <button
        className="md-speed"
        aria-label={'Playback speed ' + speed + ' times'}
        onClick={() => setSpeed(speed === 1 ? 1.25 : speed === 1.25 ? 1.5 : speed === 1.5 ? 0.75 : 1)}
      >
        {speed}×
      </button>
      <button onClick={restart} aria-label="Restart">
        <RotateCcw size={17} />
      </button>
      {document.fullscreenEnabled && (
        <button
          aria-label={wide ? 'Exit full screen' : 'Full screen'}
          onClick={() => {
            (wide ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(
              () => {},
            );
          }}
        >
          {wide ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
        </button>
      )}
    </div>
  );
}
export default function Demo() {
  const [ms, setMs] = useState(initial);
  const [playing, setPlaying] = useState(params.get('autoplay') === '1' && !motion.matches);
  const [manual, setManual] = useState(false);
  const [choices, setChoices] = useState({});
  const [speed, setSpeed] = useState(1);
  const [reduced, setReduced] = useState(motion.matches);
  const [scale, setScale] = useState(0.8);
  const now = useRef(initial),
    container = useRef(null);
  const index = atTime(ms),
    scene = scenes[index],
    local = ms - offsets[index];
  const check = useMemo(() => bill(choices.swap), [choices.swap]);
  const [title, body] = description(scene, choices, check);
  const choose = (props) => setChoices((old) => ({ ...old, ...props }));
  function move(t) {
    now.current = clamp(t, 0, duration);
    setMs(now.current);
  }
  function seek(t, still = false) {
    setPlaying(false);
    setManual(still);
    setChoices({});
    move(Number.isFinite(t) ? t : 0);
  }
  function jump(i) {
    const idx = clamp(i, 0, scenes.length - 1);
    seek(offsets[idx], true);
  }
  function go(to, patch = {}) {
    if (to === 'food-menu') {
      setPlaying(false);
      setManual(true);
      choose({ food: patch.food ?? 0 });
      return;
    }
    const i = typeof to === 'number' ? to : scenes.findIndex((s) => s.id === to);
    if (i < 0 || i >= scenes.length) return;
    const dest = scenes[i].id;
    const diff = { open: undefined, food: undefined, ...patch };
    if (dest === 'language') diff.fromLanguage = scene.id === 'answer' ? choices.lang || 'hi' : 'en';
    if (dest === 'equal') diff.mode = 'equal';
    if (dest === 'dish' || dest === 'details') diff.mode = 'dish';
    if (i < scenes.findIndex((s) => s.id === 'review')) diff.swap = false;
    if (i < scenes.findIndex((s) => s.id === 'equal')) diff.mode = undefined;
    choose(diff);
    setPlaying(false);
    setManual(i !== 0);
    move(offsets[i]);
  }
  function restart() {
    seek(0);
  }
  function play() {
    if (ms >= duration) {
      restart();
      setPlaying(true);
      return;
    }
    if (manual && !playing) choose({ food: undefined, open: undefined });
    // A step chosen by hand is already visible. Resume without replaying its entrance.
    if (manual && !playing)
      move(
        ms +
          Math.min(
            scene.length - 1100,
            ['kitchen', 'payment', 'scan', 'group'].includes(scene.id) ? scene.length - 1550 : 640,
          ),
      );
    if (!playing && manual && index < scenes.findIndex((s) => s.id === 'details'))
      choose({ mode: undefined });
    setManual(false);
    setPlaying((p) => !p);
  }
  useLayoutEffect(() => {
    const measure = () => {
      const host = container.current;
      setScale(
        Math.min(host.clientHeight / phoneHeight, host.clientWidth / phoneWidth, recording ? 1.5 : 1.18),
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const change = () => setReduced(motion.matches);
    motion.addEventListener('change', change);
    return () => motion.removeEventListener('change', change);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const start = performance.now(),
      base = now.current;
    let ref;
    function frame(t) {
      const position = base + Math.max(0, t - start) * speed;
      move(position);
      if (position >= duration) setPlaying(false);
      else ref = requestAnimationFrame(frame);
    }
    ref = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(ref);
  }, [playing, speed]);
  useEffect(() => {
    const key = (e) => {
      if (
        e.altKey ||
        e.metaKey ||
        e.ctrlKey ||
        e.target.tagName === 'INPUT' ||
        e.target.tagName === 'SELECT'
      )
        return;
      if (e.code === 'Space' && !e.target.closest('button')) {
        e.preventDefault();
        play();
      }
      if (e.code === 'ArrowLeft') go(index - 1);
      if (e.code === 'ArrowRight') go(index + 1);
      if (e.code === 'Home') restart();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });
  useEffect(() => {
    const hide = () => {
      if (document.hidden && !recording) setPlaying(false);
    };
    document.addEventListener('visibilitychange', hide);
    window.demo = {
      duration,
      offsets,
      seek: (t) => flushSync(() => seek(t)),
      play: () => {
        setManual(false);
        setPlaying(true);
      },
      pause: () => setPlaying(false),
    };
    return () => {
      delete window.demo;
      document.removeEventListener('visibilitychange', hide);
    };
  }, []);
  const show = !manual && !reduced && index > 0 ? ease(local, 0, 360) : 1;
  const start = () => {
    restart();
    setPlaying(true);
  };
  const mainEnd = index === scenes.length - 1 && !playing;
  return (
    <main className={'md-studio' + (recording ? ' recording' : manual ? ' manual' : '')}>
      <div className="md-top">
        <Brand />
        <div className="md-sim">
          <i /> Simulated demo
        </div>
      </div>
      <div className="md-stage">
        <div className="md-story">
          <ChapterBar index={scene.part} ms={ms} jump={jump} />
          <div className="md-caption" aria-live="polite" key={scene.id} style={lift(show, 9)}>
            <h1>
              {index === 0 ? (
                <>
                  Three states, <em>one table.</em>
                </>
              ) : (
                title
              )}
            </h1>
            <p>{body}</p>
          </div>
          {!recording && (
            <div className="md-cta-row">
              <button className="md-watch" onClick={mainEnd ? start : play}>
                {mainEnd ? (
                  <RotateCcw size={19} />
                ) : playing ? (
                  <Pause fill="currentColor" size={17} />
                ) : (
                  <Play fill="currentColor" size={17} />
                )}
                {mainEnd ? 'Replay' : playing ? 'Pause' : ms === 0 ? 'Watch demo' : 'Resume'}
              </button>
              <button
                className="md-next"
                onClick={() => (index === scenes.length - 1 ? restart() : go(index + 1))}
              >
                {index === 0 ? 'Step through' : index === scenes.length - 1 ? 'Start over' : 'Next step'}
                <ChevronRight size={19} />
              </button>
            </div>
          )}
        </div>
        <div className="md-device" ref={container}>
          <Phone
            {...{
              scale,
              index,
              local,
              playing,
              go,
              choices,
              choose,
              bill: check,
              reduced: reduced && !recording,
              auto: !manual,
              restart: start,
            }}
          />
        </div>
      </div>
      {!recording && <Controls {...{ ms, index, playing, play, go, seek, restart, speed, setSpeed }} />}
    </main>
  );
}
