import React from 'react';
import { CupSoda, TicketPercent, UsersRound, ReceiptText, ArrowRight } from 'lucide-react';
import { Head, Mark, Photo, Face, Faces, Tick, Verify, Action, lift } from './elements.jsx';
import { money, ease, smooth, progress, limit, lassi } from './journey.mjs';
export function Order({ id, next, back, local, bill, choices }) {
  const { rows, total } = bill;
  const preview = id === 'review';
  const joins = rows.map((_, i) =>
    preview || i === rows.length - 1
      ? 1
      : ease(local, 680 + (i * 1760) / Math.max(1, rows.length - 1), 440),
  );
  const drink = preview ? 1 : ease(local, 2400, 420);
  const running = rows.reduce((sum, d, i) => sum + joins[i] * d.price, drink * lassi);
  // In the live cart the host appears first, then the other two diners join.
  return (
    <section className="md-page order">
      <Head
        title="Table 07"
        sub="Terracotta Social"
        back={back}
        aside={<Faces people={[bill.me, ...bill.friends]} count={joins.filter((v) => v > 0.1).length} />}
      />
      <div className="md-pad">
        <h2>{preview ? 'Review order' : 'Table order'}</h2>
        <div className="md-orders">
          {[rows.length - 1, ...bill.friends.map((_, i) => i)].map((i) => {
            const p = rows[i];
            return (
              <div key={p.key} style={lift(joins[i])}>
                <Photo name={p.photo} />
                <span>
                  <b>{p.dish}</b>
                  <small>
                    {p.name}
                    {p.key === 'meera' && (choices.side ?? true) && p.photo === 'dosa'
                      ? ' · Podi on the side'
                      : ''}
                  </small>
                </span>
                <strong>{money(p.price)}</strong>
              </div>
            );
          })}
          <div style={lift(drink)}>
            <i>
              <CupSoda size={28} />
            </i>
            <span>
              <b>Sweet lassi</b>
              <small>{rows.length > 1 ? 'Shared by ' + rows.length : 'One glass'}</small>
            </span>
            <strong>₹90</strong>
          </div>
        </div>
        {preview ? (
          <div className="md-offer-row" style={lift(ease(local, 150, 500))}>
            <TicketPercent size={21} />
            <b>{bill.offer ? 'Booking offer' : 'Walk-in table'}</b>
            <strong>{bill.offer ? '−' + money(bill.offer) : 'No offer'}</strong>
          </div>
        ) : (
          <div className="md-cart-talk" style={lift(ease(local, 2750, 380))}>
            <Mark size={22} />
            <b>₹250 each</b>
            <span>Will that cover us?</span>
          </div>
        )}
        <div className="md-total">
          <b>{preview ? (bill.offer ? 'Total after offer' : 'Total') : 'Food total'}</b>
          <strong>{money(preview ? total : running)}</strong>
        </div>
      </div>
      {preview ? (
        <Action hint="order" onClick={next} sub="One order goes to the kitchen">
          Place table order
        </Action>
      ) : (
        <Action hint="budget" onClick={next} icon={<Mark size={24} />}>
          Check our budget
        </Action>
      )}
    </section>
  );
}
export function Budget({ bill, local, back, keep, swap }) {
  const { rows, average } = bill;

  return (
    <section className="md-page budget">
      <Head title="Ask MenuDot" back={back} aside={<Mark size={28} color="var(--accent)" />} />
      <div className="md-pad">
        <div className="md-prompt">Is ₹250 each enough?</div>
        <h2>
          {money(average)} <span>on average</span>
        </h2>
        <small>Including lassi, before offers</small>
        <div className="md-breakdown">
          {rows.map((p, i) => (
            <div key={p.key} style={lift(ease(local, 180 + i * 140, 350), 10)}>
              <Face person={p} />
              <b>{p.name}</b>
              {p.before > limit && <small>{money(p.before - limit)} over</small>}
              <strong>{money(p.before)}</strong>
            </div>
          ))}
        </div>
        {bill.friends.length > 0 && (
          <div className="md-advice" style={lift(ease(local, 850, 450))}>
            <h3>One way to save</h3>
            <p>
              Switch Asha’s biryani to a grain bowl and her share drops to{' '}
              <b>{money(209 + rows[0].drink)}</b>.
            </p>
            <button onClick={swap}>
              Swap and save ₹50 <ArrowRight size={17} />
            </button>
          </div>
        )}
      </div>
      <Action hint="keep" onClick={keep}>
        {bill.friends.length ? 'Keep the biryani' : 'Review order'}
      </Action>
    </section>
  );
}

export function Kitchen({ local, next, bill }) {
  const states = ['Order received', 'Preparing', 'Served'];
  const active = local < 1510 ? 0 : local < 3050 ? 1 : 2;
  const p = progress(local, active === 0 ? 0 : active === 1 ? 1510 : 3050, 690);
  const fill = 0.5 * (smooth(local, 920, 590) + smooth(local, 2460, 590));
  return (
    <section className="md-page kitchen">
      <div className="md-order-header">
        <b>Terracotta Social</b>
        <small>Table 07</small>
      </div>
      <div className="md-kitchen-live">
        {active === 2 ? (
          <Verify value={p} />
        ) : (
          <div className="md-pan">
            <svg
              width="82"
              height="87"
              viewBox="0 0 80 84"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {[0, 1, 2].map((i) => (
                <path
                  key={i}
                  d="M0 18c-8-8 8-9 0-17"
                  transform={
                    'translate(' + (28 + i * 12) + ' ' + (6 - 4 * Math.sin(local / 270 + i)) + ')'
                  }
                  opacity={0.68 + 0.3 * Math.sin(local / 270 + i)}
                />
              ))}
              <path d="M8 63h64M15 63a25 25 0 0 1 50 0M35 33h10M40 33v5M11 68l6 6h46l6-6" />
            </svg>
          </div>
        )}
        <h2 style={lift(ease(p, 0, 0.52), 9)}>{states[active]}</h2>
        <p>Order MD-0701</p>
      </div>
      <div className="md-progress-row">
        <i style={{ width: 100 * fill + '%' }} />
        {['Received', 'Cooking', 'Served'].map((state, i) => (
          <div key={state} className={active >= i ? 'active' : ''}>
            {active >= i ? <Tick size={22} /> : <span />}
            <small>{state}</small>
          </div>
        ))}
      </div>
      <div className="md-kitchen-meta">
        <div>
          <ReceiptText size={21} />
          <b>1 kitchen ticket</b>
          <strong>{money(bill.total)}</strong>
        </div>
        <div>
          <UsersRound size={21} />
          {bill.rows.length} {bill.rows.length === 1 ? 'diner' : 'diners'} <i />
          {bill.rows.length + 1} items
        </div>
      </div>
      <Action hint="bill" onClick={next} disabled={active < 2}>
        {active === 2 ? 'View bill' : 'Waiting for the kitchen'}
      </Action>
    </section>
  );
}
