import React, { useLayoutEffect, useRef, useState } from 'react';
import { scenes, ease, progress, smooth, bill as makeBill } from './journey.mjs';
import { Status } from './elements.jsx';
import Delivery from './Delivery.jsx';
import { Intro, Explore, Booking, Scanner } from './Booking.jsx';
import { Menu, Guide, Invite } from './Menu.jsx';
import { Order, Budget, Kitchen } from './Order.jsx';
import { Payment, Split, Receipt } from './Payment.jsx';

function Screen(props) {
  switch (props.id) {
    case 'intro':
      return <Intro {...props} />;
    case 'home':
    case 'dine':
      return <Explore {...props} />;
    case 'reserve':
    case 'arrival':
      return <Booking {...props} />;
    case 'scan':
      return <Scanner {...props} />;
    case 'menu':
      return <Menu {...props} />;
    case 'ask':
    case 'language':
    case 'answer':
      return <Guide {...props} />;
    case 'invite':
      return <Invite {...props} />;
    case 'group':
    case 'review':
      return <Order {...props} />;
    case 'budget':
      return <Budget {...props} />;
    case 'kitchen':
      return <Kitchen {...props} />;
    case 'equal':
    case 'dish':
    case 'details':
      return <Split {...props} />;
    case 'payment':
      return <Payment {...props} />;
    case 'receipt':
      return <Receipt {...props} />;
  }
}
const samePage = new Set(['dine', 'language', 'answer', 'dish', 'details']);
const lightStatus = ['scan', 'intro'];
export const phoneWidth = 410,
  phoneHeight = 826;
function Tap({ viewport, target, phase }) {
  const [pos, setPos] = useState(null);
  useLayoutEffect(() => {
    const glass = viewport.current;
    const control = glass?.querySelector('.current [data-hit="' + target + '"]');
    if (!control || control.disabled) return;
    const box = control.getBoundingClientRect(),
      r = glass.getBoundingClientRect();
    setPos({
      left: ((box.x - r.x + box.width * (box.width / r.width > 0.57 ? 0.8 : 0.5)) / r.width) * 100 + '%',
      top: ((box.y - r.y + box.height * 0.5) / r.height) * 100 + '%',
    });
  }, [target, viewport]);
  if (!pos) return null;
  const fade = smooth(phase, 0, 0.22) * (1 - smooth(phase, 0.62, 0.38)),
    push = smooth(phase, 0.21, 0.26);
  return (
    <div className="md-tap" aria-hidden="true" style={{ ...pos, opacity: fade }}>
      <i style={{ transform: 'scale(' + (1.1 + push * 0.86) + ')', opacity: 0.94 - push * 0.52 }} />
      <b style={{ transform: 'scale(' + (1.12 - 0.38 * Math.sin(Math.PI * phase)) + ')' }} />
    </div>
  );
}

export default function Phone({
  scale,
  index,
  local,
  go,
  restart,
  playing,
  auto,
  reduced,
  choices,
  choose,
  bill,
}) {
  const scene = scenes[index],
    { id } = scene;
  const glass = useRef(null),
    front = useRef(null);
  const transition = !reduced && auto && index > 0 && !samePage.has(id) ? ease(local, 0, 420) : 1;
  const modal = ['reserve', 'budget', 'payment', 'invite'].includes(id);
  const tap = progress(local, scene.length - 820, 780);
  const realTime = auto || playing;
  const lang = choices.lang || 'hi';
  const mode = choices.mode || 'dish';
  const open = choices.open ?? (id === 'details' ? 2 : -1);
  function view(j, t) {
    const page = scenes[j].id;
    const next = () => go(j + 1);
    const back = () =>
      go(
        page === 'payment'
          ? mode === 'equal'
            ? 'equal'
            : 'dish'
          : page === 'equal' || page === 'dish' || page === 'details'
            ? 'kitchen'
            : j - 1,
      );
    if (choices.food !== undefined && page === 'home')
      return (
        <Delivery
          stage={choices.food}
          open={(v) => (v === null ? go('dine') : v < 0 ? go('home') : go('food-menu', { food: v }))}
        />
      );
    return (
      <Screen
        {...{
          id: page,
          next,
          back,
          go,
          local: t,
          bill: ['budget', 'group', 'invite'].includes(page) ? makeBill() : bill,
          slot: choices.slot || '7:30 pm',
          setSlot: (slot) => go('reserve', { slot }),
          lang: page === 'ask' ? 'en' : page === 'language' ? choices.fromLanguage || 'en' : lang,
          changeLanguage: (code) => go('answer', { lang: code }),
          keep: () => go('review', { swap: false }),
          swap: () => go('review', { swap: true }),
          mode: page === 'equal' ? 'equal' : page === 'dish' || page === 'details' ? 'dish' : mode,
          open: page === id ? open : -1,
          setMode: (value) => go(value, { mode: value, open: -1 }),
          toggle: (i) =>
            go(page, { open: open === i ? -1 : i, mode: page === 'equal' ? 'equal' : 'dish' }),
          restart,
        }}
      />
    );
  }
  useLayoutEffect(() => {
    if (realTime || reduced) return;
    const el = front.current;
    const anim = el.animate(
      [
        { opacity: 0.65, transform: 'translateY(7px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 215, easing: 'cubic-bezier(.22,.76,.26,1)' },
    );
    return () => anim.cancel();
  }, [id, choices.food]);
  const light = lightStatus.includes(id);
  const slotPhase = progress(local, 550, 760);
  return (
    <div className="md-hardware" style={{ width: phoneWidth * scale, height: phoneHeight * scale }}>
      <div className="md-phone" style={{ transform: 'scale(' + scale + ')' }}>
        <i className="md-metal" />
        <div className="md-glass" ref={glass} aria-label="Simulated phone">
          <Status light={light} time={index < 4 ? '6:42' : index < 14 ? '7:30' : '8:15'} />
          {transition < 1 && (
            <div
              className="md-screen under"
              inert
              aria-hidden="true"
              style={{
                transform: modal
                  ? 'scale(' + (1 - 0.045 * transition) + ')'
                  : 'translateX(' + -17 * transition + '%)',
              }}
            >
              {view(index - 1, scenes[index - 1].length)}
            </div>
          )}
          {transition < 1 && <div className="md-underlay" style={{ opacity: 0.18 * transition }} />}
          <div
            key={id + (choices.food ?? '')}
            className="md-screen current"
            ref={front}
            data-scene={id}
            style={{
              transform:
                transition === 1
                  ? 'none'
                  : (modal ? 'translateY(' : 'translateX(') + (1 - transition) * 100 + '%)',
            }}
          >
            {view(index, !realTime || reduced ? scene.length : local)}
          </div>
          {!reduced && auto && tap > 0 && tap < 1 && scene.target && (
            <Tap key={"tap-"+id} viewport={glass} target={scene.target} phase={tap} />
          )}
          {id === 'reserve' && auto && !reduced && slotPhase > 0 && slotPhase < 1 && (
            <Tap phase={slotPhase} viewport={glass} target="slot" />
          )}
          <div className={'md-island' + (light ? ' light' : '')} />
        </div>
      </div>
    </div>
  );
}
