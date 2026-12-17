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
  money,
  cashText,
  rewardFor,
} from './journey.mjs';
import './studio.css';
import './mobile.css';
import './native.css';
import './rewards.css';
import './chat.css';
import './campaign.css';

const params = new URLSearchParams(location.search);
const recording = params.get('record') === '1';
const initial = clamp(Number(params.get('t')) || 0, 0, duration);
const motion = matchMedia('(prefers-reduced-motion: reduce)');

function description(scene, choices, check) {
  const { slot, swap, mode, open } = choices;
  if (scene.id === 'wallet') {
    const paid = mode === 'equal' ? check.me.equal : check.me.share;
    return [
      scene.title,
      'Meera earns ' + cashText(rewardFor(paid)) + ' on her ' + money(paid) + ' share in this demo.',
    ];
  }
  if (choices.viewCash) return ['DineCash', 'See the reward offer and your DineCash balance.'];
  if (choices.settled && scene.id === 'dine')
    return ['Back on Dineout', 'Open DineCash beside search to see the reward from your meal.'];
  if (choices.food !== undefined) return foodCopy[choices.food];
  if (choices.history?.length && ['ask', 'taste', 'region', 'answer', 'mild'].includes(scene.id))
    return [
      'Ask MenuDot',
      'Try a follow-up about spice, ingredients or price. Add your pick straight from the chat.',
    ];
  if (scene.id === 'menu' && choices.walkIn)
    return ['At Table 07', 'Select a dish for details or ask MenuDot what fits your budget.'];
  if (scene.id === 'reserve' && (slot || choices.guests || choices.date))
    return [
      'A table for ' + (choices.guests || 3),
      'Asha chooses ' + (slot || '7:30 pm') + ' on ' + (17 + (choices.date || 0)) + ' December.',
    ];
  if (['dish', 'equal', 'details'].includes(scene.id) && open >= 0) {
    const row = check.rows[open],
      equal = scene.id === 'equal';
    return [
      row.name + '’s share is ' + money(equal ? row.equal : row.share),
      equal
        ? 'Everyone takes an equal share of the final bill.'
        : money(row.price) +
          ' for the main, ' +
          money(row.drink) +
          ' for lassi' +
          (row.saving ? ' and ' + money(row.saving) + ' off.' : '.'),
    ];
  }
  if (scene.id === 'review' && swap)
    return [
      'The swap saves ₹50',
      'Asha chooses the grain bowl. The new total is ' + money(check.total) + '.',
    ];
  if (scene.id === 'language' && choices.fromLanguage)
    return [scene.title, 'Switch languages and keep the conversation.'];
  if (
    (choices.main && choices.main !== 'dosa') ||
    (choices.guests && choices.guests !== 3) ||
    choices.walkIn ||
    swap ||
    (choices.rate && choices.rate !== 30)
  ) {
    const n = check.rows.length,
      me = check.me;
    const caption = {
      invite: ['Your pick is in', me.dish + ' costs ' + money(me.price) + ' before drinks and offers.'],
      group: [
        'One table order',
        n + (n === 1 ? ' main' : ' mains') + ' and lassi come to ' + money(check.subtotal) + '.',
      ],
      budget: [
        'Check the budget',
        'The average is ' + money(check.average) + ' before offers. Check every share before ordering.',
      ],
      review: [
        'Your table order',
        'The total is ' + money(check.total) + ' for ' + n + (n === 1 ? ' guest.' : ' guests.'),
      ],
      kitchen: ['One kitchen ticket', 'Follow the order from the kitchen to the table.'],
      equal: [
        'An equal split',
        'Meera’s share comes to ' + money(me.equal) + ' when everyone splits equally.',
      ],
      dish: [
        'Split by dish',
        'Meera pays ' +
          money(me.share) +
          ' for her food and her share of the drink, including any offer.',
      ],
      details: [
        'Every rupee explained',
        money(me.price) +
          ' for the main, ' +
          money(me.drink) +
          ' for lassi' +
          (me.saving ? ' and ' + money(me.saving) + ' off.' : '.'),
      ],
      payment: [
        'Pay your share',
        'Meera has ' + money(mode === 'equal' ? me.equal : me.share) + ' left to pay.',
      ],
      receipt: [scene.title, 'The restaurant closes one bill for ' + money(check.total) + '.'],
    };
    if (caption[scene.id]) return caption[scene.id];
  }
  if (scene.id === 'details' && open === -1)
    return ['Choose a friend', 'Tap a name to see how the restaurant bill divides up.'];
  if (scene.id === 'dish' && mode === 'dish')
    return ['Split by dish', 'Everyone pays for their own main and one third of the lassi.'];
  if (scene.id === 'payment' && mode === 'equal')
    return ['Pay an equal share', 'Meera has ' + money(check.rows[2].equal) + ' left to pay.'];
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
  const [playing, setPlaying] = useState(
    params.get('app') !== '1' && params.get('autoplay') === '1' && !motion.matches,
  );
  const [manual, setManual] = useState(params.get('app') === '1' && !recording);
  const [immersive, setImmersive] = useState(params.get('app') === '1' && !recording);
  useLayoutEffect(() => {
    if (!immersive) return;
    const resize = () =>
      document.documentElement.style.setProperty(
        '--app-height',
        (window.visualViewport?.height || innerHeight) + 'px',
      );
    resize();
    window.visualViewport?.addEventListener('resize', resize);
    return () => window.visualViewport?.removeEventListener('resize', resize);
  }, [immersive]);
  const [choices, setChoices] = useState({});
  const [speed, setSpeed] = useState(1);
  const [reduced, setReduced] = useState(motion.matches);
  const [scale, setScale] = useState(0.8);
  const now = useRef(initial),
    container = useRef(null);
  const index = atTime(ms),
    scene = scenes[index],
    local = ms - offsets[index];
  const check = useMemo(
    () => bill(choices.swap, choices.main, choices.guests, choices.walkIn ? 0 : choices.rate),
    [choices.swap, choices.main, choices.guests, choices.rate, choices.walkIn],
  );
  const [title, body] = description(scene, choices, check);
  const choose = (props) => setChoices((old) => ({ ...old, ...props }));
  function freeze() {
    setPlaying(false);
    setManual(true);
    move(offsets[index]);
  }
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
    if (
      to === 'dine' &&
      (choices.booked || scene.id === 'confirmed' || scene.id === 'atTable') &&
      !patch.settled
    )
      to = 'atTable';
    if (to === 'food-menu') {
      setPlaying(false);
      setManual(true);
      choose({ food: patch.food ?? 0 });
      return;
    }
    const i = typeof to === 'number' ? to : scenes.findIndex((s) => s.id === to);
    if (i < 0 || i >= scenes.length) return;
    const dest = scenes[i].id;
    const diff = { open: undefined, food: undefined, viewCash: false, ...patch };
    if (dest === 'confirmed' || dest === 'atTable') {
      diff.settled = false;
      diff.booked = true;
      diff.walkIn = false;
    }
    if (dest === 'dine' && patch.settled) {
      setChoices({ liked: choices.liked });
      diff.booked = false;
    }
    if (dest === 'language') {
      diff.returnScene = scene.id;
      diff.fromLanguage = choices.lang || (['answer', 'mild'].includes(scene.id) ? 'hi' : 'en');
    }
    if (dest === 'home' && scene.id !== 'home') {
      const { liked, booked, date, slot, guests, rate, credit } = choices;
      setChoices({
        liked,
        credit,
        ...(booked || scene.id === 'confirmed' || scene.id === 'atTable'
          ? { booked: true, date, slot, guests, rate }
          : {}),
      });
    }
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
    setImmersive(false);
    seek(0);
  }
  function play() {
    setImmersive(false);
    if (ms >= duration) {
      restart();
      setPlaying(true);
      return;
    }
    if (manual && !playing) setChoices({});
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
    <main
      className={
        'md-studio' +
        (recording ? ' recording' : (manual ? ' manual' : '') + (immersive ? ' app-mode' : ''))
      }
    >
      <div className="md-top">
        <Brand />
        <div className="md-sim">
          <i /> {immersive ? 'Demo' : 'Simulated demo'}
          {!recording && (
            <button
              className="try-app"
              onClick={() => {
                freeze();
                setImmersive(!immersive);
              }}
            >
              {immersive ? 'Back to demo' : 'Try app'}
            </button>
          )}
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
                onClick={() =>
                  index === 0
                    ? jump(chapters[2].index)
                    : index === scenes.length - 1
                      ? restart()
                      : go(index + 1)
                }
              >
                {index === 0 ? 'Try MenuDot' : index === scenes.length - 1 ? 'Start over' : 'Next step'}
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
              freeze,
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
