import React, { useLayoutEffect, useRef, useState } from 'react';
import { scenes, ease, progress, smooth, bill as makeBill } from './journey.mjs';
import { Status } from './elements.jsx';
import Delivery from './Delivery.jsx';
import { Menu as AndroidMenu, Square, Triangle } from 'lucide-react';
import { Wallet } from './DineCash.jsx';
import { Explore, Venue } from './Discover.jsx';
import { Booking, Scanner } from './Booking.jsx';
import { Menu, Guide, Invite } from './Menu.jsx';
import { Order, Budget, Kitchen } from './Order.jsx';
import { Payment, Split, Receipt } from './Payment.jsx';

function Screen(props) {
  switch (props.id) {
    case 'venue':
      return <Venue {...props} />;
    case 'home':
    case 'atTable':
    case 'dine':
      return <Explore {...props} />;
    case 'reserve':
    case 'confirmed':
      return <Booking {...props} />;
    case 'scan':
      return <Scanner {...props} />;
    case 'menu':
      return <Menu {...props} />;
    case 'ask':
    case 'taste':
    case 'region':
    case 'mild':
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
    case 'wallet':
      return <Wallet {...props} />;
    case 'receipt':
      return <Receipt {...props} />;
  }
}
const samePage = new Set(['dine', 'taste', 'region', 'language', 'answer', 'mild', 'dish', 'details']);

export const phoneWidth = 410,
  phoneHeight = 886;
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
  freeze,
  bill,
}) {
  const scene = scenes[index],
    { id } = scene;
  const glass = useRef(null),
    front = useRef(null);
  const transition = !reduced && auto && index > 0 && !samePage.has(id) ? ease(local, 0, 420) : 1;
  const returning = id === 'atTable';
  const modal = ['reserve', 'budget', 'payment', 'invite'].includes(id);
  const tap = progress(local, scene.length - 820, 780);
  const realTime = auto || playing;
  const lang = choices.lang || 'hi';
  const mode = choices.mode || 'dish';
  const open = choices.open ?? (id === 'details' ? bill.rows.length - 1 : -1);
  function view(j, t) {
    const page = scenes[j].id;
    const next = () => go(j + 1);
    const back = () =>
      go(
        page === 'scan'
          ? choices.walkIn
            ? 'dine'
            : 'atTable'
          : page === 'payment'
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
          choices,
          choose,
          freeze,
          manual: !realTime,
          reduced,
          bill: ['budget', 'group', 'invite'].includes(page)
            ? makeBill(false, choices.main, choices.guests, choices.walkIn ? 0 : choices.rate)
            : bill,
          slot: choices.slot || '7:30 pm',
          setSlot: (slot) => go('reserve', { slot }),
          lang:
            page === 'language'
              ? choices.fromLanguage || 'en'
              : page === 'answer' || page === 'mild'
                ? lang
                : choices.lang || 'en',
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
  const food = id === 'home' && choices.food === undefined;
  const slotPhase = progress(local, 550, 760);
  return (
    <div className="md-hardware" style={{ width: phoneWidth * scale, height: phoneHeight * scale }}>
      <div className="md-phone" style={{ transform: 'scale(' + scale + ')' }}>
        <i className="md-metal" />
        <div className="md-glass" ref={glass} aria-label="Simulated phone">
          <Status
            light
            time={
              scene.part === 0
                ? '5:26'
                : scene.part < 4
                  ? (choices.slot || '7:30 pm').split(' ')[0]
                  : '8:15'
            }
          />
          {transition < 1 && (
            <div
              className="md-screen under"
              inert
              aria-hidden="true"
              style={{
                transform: returning
                  ? 'translateX(' + transition * 100 + '%)'
                  : modal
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
            className={'md-screen current' + (bill.rows.length > 3 ? ' compact-order' : '')}
            ref={front}
            data-scene={id}
            data-size={bill.rows.length}
            style={{
              transform:
                transition === 1
                  ? 'none'
                  : returning
                    ? 'translateX(' + -100 * (1 - transition) + '%)'
                    : (modal ? 'translateY(' : 'translateX(') + (1 - transition) * 100 + '%)',
            }}
          >
            {view(index, !realTime || reduced ? scene.length : local)}
          </div>
          {!reduced && auto && tap > 0 && tap < 1 && scene.target && (
            <Tap key={'tap-' + id} viewport={glass} target={scene.target} phase={tap} />
          )}
          {id === 'reserve' && auto && !reduced && slotPhase > 0 && slotPhase < 1 && (
            <Tap phase={slotPhase} viewport={glass} target="slot" />
          )}
          <div
            className={'android ' + (food ? 'light' : ['dine', 'atTable'].includes(id) ? '' : 'black')}
          >
            <button aria-label="Dineout home" onClick={() => go('dine')}>
              <AndroidMenu size={15} />
            </button>
            <button aria-label="Home screen" onClick={() => go('home')}>
              <Square size={14} />
            </button>
            <button
              aria-label="Go back"
              onClick={() => {
                if (choices.food !== undefined)
                  return choices.food > 0 ? go('food-menu', { food: choices.food - 1 }) : go('home');
                const back = front.current.querySelector('[aria-label="Close"],[aria-label="Back"]');
                if (back) back.click();
                else if (id === 'atTable' || id === 'dine') go('home');
                else go(Math.max(0, index - 1));
              }}
            >
              <Triangle size={13} style={{ transform: 'rotate(-90deg)' }} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
