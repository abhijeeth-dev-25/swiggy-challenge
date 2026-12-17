import React from 'react';
import { CreditRow } from './DineCash.jsx';
import { ChevronDown, TicketPercent, LockKeyhole, ReceiptText, RotateCcw } from 'lucide-react';
import { Action, Head, Verify, Tick, Face, TableMark, lift } from './elements.jsx';
import { money, ease, smooth } from './journey.mjs';

export function Split({ bill, back, id, go, local, open, toggle, mode, setMode }) {
  const equal = mode === 'equal';
  const slide = id === 'dish' ? smooth(local, 0, 580) : equal ? 0 : 1;
  const amounts = bill.rows.map((p) => Math.round(p.equal * (1 - slide) + p.share * slide));
  amounts[0] = bill.total - amounts.slice(1).reduce((sum, n) => sum + n, 0);
  return (
    <section className="md-page split">
      <Head title="Table 07" sub="Terracotta Social" back={back} aside={<TableMark size={29} />} />
      <div className="md-pad">
        <div className="md-title-row">
          <h2>Split the bill</h2>
          <strong>{money(bill.total)}</strong>
        </div>
        <div className="md-split-tabs">
          <i style={{ transform: 'translateX(' + 100 * slide + '%)' }} />
          <button onClick={() => setMode('equal')} aria-pressed={equal}>
            Equally
          </button>
          <button data-hit="dish" onClick={() => setMode('dish')} aria-pressed={!equal}>
            By dish
          </button>
        </div>
        <div className="md-people">
          {bill.rows.map((p, i) => {
            const expanded = open === i;
            const f = expanded ? (id === 'details' ? ease(local, 0, 420) : 1) : 0;
            return (
              <div className="md-person" key={p.name}>
                <button onClick={() => toggle(i)} aria-expanded={expanded} data-hit={p.key}>
                  <Face person={p} size={40} />
                  <span>
                    <b>{p.name}</b>
                    <small>{p.dish}</small>
                  </span>
                  <strong className={p.key === 'meera' && !equal ? 'saved' : ''}>
                    {money(amounts[i])}
                  </strong>
                  <ChevronDown size={19} style={{ transform: 'rotate(' + 180 * f + 'deg)' }} />
                </button>
                {expanded && (
                  <div className="md-detail-wrap" style={{ height: f * 124, opacity: f }}>
                    <div className="md-detail">
                      {equal ? (
                        <>
                          <div>
                            Restaurant bill <b>{money(bill.subtotal)}</b>
                          </div>
                          <div>
                            Booking offer <b>−{money(bill.offer)}</b>
                          </div>
                          <div>
                            Split among {bill.rows.length} <b>{money(p.equal)}</b>
                          </div>
                        </>
                      ) : (
                        <>
                          <div>
                            {p.dish} <b>{money(p.price)}</b>
                          </div>
                          <div>
                            Shared lassi <b>+{money(p.drink)}</b>
                          </div>
                          <div>
                            Booking offer <b>−{money(p.saving)}</b>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {open < 0 && !equal && bill.me.equal > bill.me.share && (
          <div className="split-saving" style={lift(slide, 10)}>
            Meera pays <b>{money(bill.me.equal - bill.me.share)} less</b> by dish
          </div>
        )}
      </div>
      <Action
        hint="split"
        onClick={() => go('payment')}
        sub={
          <>
            <TicketPercent size={17} />{' '}
            {bill.offer ? money(bill.offer) + ' booking offer applied' : 'Walk-in · No booking offer'}
          </>
        }
      >
        Confirm split
      </Action>
    </section>
  );
}

export function Payment({ bill, back, mode, local, next }) {
  const remaining = amountFor(bill.me, mode);
  return (
    <section className="md-page payment">
      <Head title="Pay your share" back={back} />
      <div className="md-pad">
        <div className="md-due">
          <small>Meera’s share</small>
          <h2>{money(remaining)}</h2>
          <p>Terracotta Social · Table 07</p>
        </div>
        <div className="md-settle">
          {bill.rows.map((p, i) => {
            const paid = p.key !== 'meera' && local >= 420 + (i * 1240) / bill.rows.length;
            return (
              <div key={p.key}>
                <Face person={p} size={38} />
                <b>{p.name}</b>
                <span
                  style={lift(paid ? ease(local, 420 + (i * 1240) / bill.rows.length, 250) : 1, 6)}
                  className={paid ? 'paid' : ''}
                >
                  {paid ? (
                    <>
                      <Tick />
                      Paid
                    </>
                  ) : p.key === 'meera' ? (
                    'You'
                  ) : (
                    'Pending'
                  )}
                </span>
                <strong>{money(amountFor(p, mode))}</strong>
              </div>
            );
          })}
        </div>
      </div>
      <Action
        hint="pay"
        onClick={next}
        sub={
          <>
            <LockKeyhole size={16} /> Simulated payment
          </>
        }
        disabled={local < 1350}
      >
        Pay {money(remaining)}
      </Action>
    </section>
  );
}
export const amountFor = (row, mode) => (mode === 'equal' ? row.equal : row.share);

export function Receipt({ bill, mode, local, restart, next }) {
  return (
    <section className="md-page receipt">
      <div className="md-paid">
        <Verify value={local / 890} />
        <h2>Bill settled</h2>
        <p>Terracotta Social · Table 07</p>
      </div>
      <div className="md-receipt" style={lift(ease(local, 220, 520), 28)}>
        <div className="receipt-code">
          <ReceiptText size={19} /> MD-0701{' '}
          <span>
            {bill.rows.length} {bill.rows.length === 1 ? 'payment' : 'payments'}
          </span>
        </div>
        {bill.rows.map((p, i) => (
          <div key={p.key} className="receipt-person" style={lift(ease(local, 500 + i * 120, 340), 8)}>
            <Tick size={17} />
            {p.name}
            <b>{money(amountFor(p, mode))}</b>
          </div>
        ))}
        <div className="md-perf" />
        <div className="md-result">
          <b>Total paid</b>
          <strong>{money(bill.total)}</strong>
        </div>
        <div className="md-balance">
          Balance due <b>₹0</b>
        </div>
      </div>
      <CreditRow amount={amountFor(bill.me, mode)} onClick={next} local={local} />
      <Action
        onClick={restart}
        className="again"
        icon={<RotateCcw size={18} />}
        sub="Demo complete. No money moved."
      >
        Replay demo
      </Action>
    </section>
  );
}
