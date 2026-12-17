import React from 'react';
import { ChevronLeft, Check, ArrowRight } from 'lucide-react';
import { artBank } from '../fixtures/staged.js';
import dosa from './images/dosa.webp';
import friends from './images/friends.webp';
import table from './images/table.webp';
import { ease, progress } from './journey.mjs';

export const images = { ...artBank, dosa, table, friends };
export const Photo = ({ name, alt = '', ...props }) => (
  <img {...props} src={images[name]} alt={alt} draggable="false" />
);
// A covered dish with a speech tail. The same mark labels the dish guide and the player.
export function Mark({ size = 28, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.6"
      aria-hidden="true"
      {...props}
    >
      <path d="M5 20a13 13 0 0 1 26 0M2.8 20.5h30.4l-2.9 4.2a3 3 0 0 1-2.5 1.3h-7.5l-7.9 5.3.9-5.3H8.1a3 3 0 0 1-2.5-1.4zM15.4 3.9h5.2M18 4v3" />
      <path d="M11 15.9a7.5 7.5 0 0 1 4.4-3.7" strokeWidth="2.4" />
    </svg>
  );
}
export function TableMark({ size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="7.3" />
      <path d="M13 4.5a3 3 0 1 1 6 0M7.4 24a3 3 0 1 1-3.2-5M24.6 24a3 3 0 1 0 3.2-5M16 12v4l3.8 1.8M16 16l-3.8 1.8" />
    </svg>
  );
}
export function Brand() {
  return (
    <div className="md-brand">
      <i>
        <Mark size={25} />
      </i>
      <b>
        Menu<span>Dot</span>
      </b>
      <span className="md-wordmark">Swiggy Dineout</span>
    </div>
  );
}
export function Status({ time, light }) {
  return (
    <div className={'md-status' + (light ? ' light' : '')} aria-hidden="true">
      <b>{time}</b>
      <i />
      <svg width="71" height="16" viewBox="0 0 74 16" fill="currentColor">
        <rect x="0" y="9" width="3.2" height="5" rx="1" />
        <rect x="4.7" y="7" width="3.2" height="7" rx="1" />
        <rect x="9.4" y="4" width="3.2" height="10" rx="1" />
        <rect x="14.1" y="2" width="3.2" height="12" rx="1" />
        <path d="M23 5a13 13 0 0 1 18 0l-1.9 2a10.4 10.4 0 0 0-14.2 0zm3.4 3.4a8.1 8.1 0 0 1 11.2 0l-1.9 2a5.4 5.4 0 0 0-7.4 0zm3.4 3.5a3.2 3.2 0 0 1 4.4 0L32 14.3z" />
        <rect
          x="46"
          y="2"
          width="24.5"
          height="12.4"
          rx="3.4"
          fill="none"
          stroke="currentColor"
          opacity=".45"
        />
        <rect x="47.7" y="3.7" width="20.5" height="9" rx="2" />
        <path d="M72 6q3 2 0 4z" opacity=".6" />
      </svg>
    </div>
  );
}
export function Head({ back, title, sub, aside, over = false }) {
  return (
    <header className={'md-head' + (over ? ' over' : '')}>
      <button type="button" aria-label="Back" className="ic" onClick={back}>
        <ChevronLeft size={24} />
      </button>
      <div>
        <b>{title}</b>
        {sub && <small>{sub}</small>}
      </div>
      {aside}
    </header>
  );
}
export function Action({
  onClick,
  children,
  hint = 'next',
  icon,
  amount,
  sub,
  className = '',
  ...rest
}) {
  return (
    <div className="md-action">
      {sub && <div className="md-hint">{sub}</div>}
      <button
        type="button"
        data-hit={hint}
        onClick={onClick}
        className={'md-main ' + className}
        {...rest}
      >
        {icon}
        <strong>{children}</strong>
        {amount && <b>{amount}</b>}
        <ArrowRight size={20} strokeWidth={2.4} />
      </button>
    </div>
  );
}
export function Tick({ size = 16 }) {
  return (
    <span className="md-tick" style={{ width: size, height: size }}>
      <Check size={size * 0.68} strokeWidth={3.2} />
    </span>
  );
}
export function Verify({ value = 1 }) {
  const p = ease(value, 0, 0.46);
  return (
    <span
      className="md-verify"
      aria-hidden="true"
      style={{
        opacity: p,
        transform: 'scale(' + (0.68 + p * 0.32 + Math.sin(p * Math.PI) * 0.12) + ')',
      }}
    >
      <svg
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M8 21l8 8L33 11"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset={1 - progress(value, 0.22, 0.55)}
        />
      </svg>
    </span>
  );
}
export function Face({ person, size = 36 }) {
  return (
    <span
      aria-hidden="true"
      className={'md-face ' + person.key}
      style={{ width: size, height: size, fontSize: size * 0.43 }}
    >
      {person.name[0]}
    </span>
  );
}
export function Faces({ people, count = people.length }) {
  return (
    <span className="md-stack" aria-hidden="true">
      {people.slice(0, count).map((p) => (
        <Face key={p.key} person={p} size={30} />
      ))}
    </span>
  );
}
export function lift(p, distance = 16) {
  return { opacity: p, transform: 'translateY(' + (1 - p) * distance + 'px)' };
}
export function Dietary({ veg = true }) {
  return (
    <span
      role="img"
      aria-label={veg ? 'Vegetarian' : 'Non-vegetarian'}
      className={'md-veg' + (veg ? '' : ' meat')}
    />
  );
}
export function Choice({ active, label, onClick, hint }) {
  return (
    <button data-hit={hint} onClick={onClick} className={active ? 'on' : ''} aria-pressed={active}>
      {label}
    </button>
  );
}
