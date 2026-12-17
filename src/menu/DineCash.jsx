import React, { useState } from 'react';
import { ChevronDown, ChevronRight, BadgeCheck, Utensils, WalletCards } from 'lucide-react';
import { Head, Photo, lift } from './elements.jsx';
import { cashText, dineCashRate, ease, money, rewardFor } from './journey.mjs';

export function DineCashMark({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path fill="#076940" stroke="#8de6ab" strokeWidth="1.7" d="M24 2 44 13.5v21L24 46 4 34.5v-21z" />
      <path fill="#199c65" d="M24 6.5 40 16v16L24 41.5 8 32V16z" />
      <path fill="#68e6ab" d="M4 13.5 24 2l20 11.5-4 2.5L24 6.5 8 16Z" />
      <path fill="#004e3c" d="m4 34.5 4-2.5 16 9.5V46z" />
      <path
        d="M18 15h13M17.5 20h13M19 15c8 0 9 11 0 11l9 8"
        stroke="#e1ffce"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function QRMark({ size = 28 }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" width={size} height={size} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="2.15" strokeLinecap="round">
        <path d="M3 10V6a3 3 0 0 1 3-3h4m12 0h4a3 3 0 0 1 3 3v4M3 22v4a3 3 0 0 0 3 3h4m12 0h4a3 3 0 0 0 3-3v-4" />
        <rect x="8" y="8" width="5.5" height="5.5" rx=".7" />
        <rect x="18.5" y="8" width="5.5" height="5.5" rx=".7" />
        <rect x="8" y="18.5" width="5.5" height="5.5" rx=".7" />
        <path d="M18.5 18.5H21v3h3m-5.5 2.5h.1m5.4-5.5h.1" />
      </g>
    </svg>
  );
}

export function Wallet({ choices, bill, mode, back, go, fromHome = false, local = 1000, freeze }) {
  const [details, setDetails] = useState(false);
  const paid = fromHome ? choices.credit?.paid : mode === 'equal' ? bill.me.equal : bill.me.share;
  const earned = paid ? rewardFor(paid) : 0;
  const balance = (choices.credit?.balance || 0) + (fromHome ? 0 : earned);
  const done = () => (fromHome ? back() : go('dine', { settled: true, credit: { paid, balance } }));
  return (
    <section className="md-page rewards-page">
      <Head title="DineCash" back={back} aside={<DineCashMark size={29} />} />
      <div className="reward-body native-scroll">
        <div className="cash-card" style={lift(ease(local, 0, 420), 12)}>
          <div className="cash-symbol">
            <DineCashMark size={102} />
          </div>
          <span>Available balance</span>
          <strong>{cashText(balance)}</strong>
          <small>{balance ? 'For your next meal on Dineout' : 'Earn rewards when you dine out'}</small>
        </div>
        {paid ? (
          <div style={lift(ease(local, 300, 360), 8)}>
            <h2>Latest reward</h2>
            <div className="reward-line">
              <Photo name="banquet" alt="" />
              <span>
                <b>Terracotta Social</b>
                <small>Table 07 · Paid {money(paid)}</small>
              </span>
              <strong>+{cashText(earned)}</strong>
            </div>
            <div className="cash-explain">
              <BadgeCheck size={19} />
              <span>
                {dineCashRate}% of your {money(paid)} share
              </span>
              <b>{cashText(earned)}</b>
            </div>
          </div>
        ) : (
          <div className="earn-offer">
            <h2>Earn on your next meal</h2>
            <div className="reward-line">
              <Photo name="banquet" alt="" />
              <span>
                <b>Terracotta Social</b>
                <small>Madhapur, Hyderabad</small>
              </span>
              <strong>{dineCashRate}% back</strong>
            </div>
          </div>
        )}
        <button
          aria-expanded={details}
          className="cash-info"
          onClick={() => {
            freeze();
            setDetails(!details);
          }}
        >
          How DineCash works <ChevronDown size={18} />
        </button>
        {details && (
          <div className="reward-rules">
            <p>
              <Utensils size={18} />
              Pay your share of an eligible dining bill.
            </p>
            <p>
              <WalletCards size={18} />
              Use the reward on a future visit. Today’s bill stays the same.
            </p>
          </div>
        )}
      </div>
      <div className="book-dock reward-dock">
        <small>Simulated rewards · No cash value</small>
        <button className="native-primary" onClick={done}>
          {fromHome ? 'Done' : 'Back to Dineout'}
        </button>
      </div>
    </section>
  );
}

export function CreditRow({ amount, onClick, local }) {
  return (
    <button
      className="credit-row"
      onClick={onClick}
      data-hit="rewards"
      style={lift(ease(local, 1100, 430), 8)}
    >
      <DineCashMark size={31} />
      <span>DineCash earned</span>
      <strong>+{cashText(rewardFor(amount))}</strong>
      <ChevronRight size={18} />
    </button>
  );
}
