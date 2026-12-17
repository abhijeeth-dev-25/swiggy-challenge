import React from 'react';
import {
  ArrowLeft,
  Moon,
  CalendarDays,
  Clock3,
  UsersRound,
  ArrowRight,
  BadgeIndianRupee,
} from 'lucide-react';
import { Head, Photo, Tick, Verify, lift } from './elements.jsx';
import { ease, smooth } from './journey.mjs';

const days = ['Today', 'Fri', 'Sat', 'Sun', 'Mon'];
const times = [
  '5:30',
  '6:00',
  '6:30',
  '7:00',
  '7:30',
  '8:00',
  '8:30',
  '9:00',
  '9:30',
  '10:00',
  '10:30',
].map((t) => t + ' pm');
export function Booking({ id, local, choices, go, back, slot, freeze, choose }) {
  const { date = 0, guests = 3, rate = 30 } = choices;
  const select = (diff) => {
    freeze();
    choose(diff);
  };
  const active = local < 960 && !choices.slot ? '6:30 pm' : slot;
  if (id === 'reserve')
    return (
      <section className="md-page native-book">
        <header>
          <button aria-label="Back" onClick={back}>
            <ArrowLeft size={23} />
          </button>
          <div>
            <b>Book table</b>
            <small>Terracotta Social</small>
          </div>
        </header>
        <div className="book-gold">
          <BadgeIndianRupee size={19} /> Earn 20% DineCash on your bill payment
        </div>
        <div className="booking-rows native-scroll">
          <h3>Number of guest(s)</h3>
          <div className="book-set">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                aria-pressed={guests === n}
                aria-label={n + ' guests'}
                onClick={() => select({ guests: n })}
              >
                {n}
              </button>
            ))}
          </div>
          <h3>When are you visiting?</h3>
          <div className="book-set native-date">
            <span>Dec</span>
            {days.map((d, i) => (
              <button key={d} aria-pressed={date === i} onClick={() => select({ date: i })}>
                <b>{17 + i}</b>
                {d}
                <small>{rate}% off</small>
              </button>
            ))}
          </div>
          <div className="dinner-slots">
            <b>
              <Moon size={16} /> Dinner
            </b>
            <div>
              {times.map((t) => (
                <button
                  key={t}
                  aria-pressed={active === t}
                  aria-label={t}
                  data-hit={t === '7:30 pm' ? 'slot' : undefined}
                  onClick={() => select({ slot: t })}
                >
                  <b>{t.padStart(8, '0')}</b>
                  <small>{rate}% off</small>
                </button>
              ))}
            </div>
          </div>
          <h3>Booking option for {active.toUpperCase()}</h3>
          <div className="book-terms">
            {[30, 20].map((r) => (
              <button key={r} aria-pressed={rate === r} onClick={() => select({ rate: r })}>
                <i />
                {r === 30 && (
                  <em>
                    one <b>EXCLUSIVE</b>
                  </em>
                )}
                <b>{r}% off on total bill</b>
                <small>Up to ₹60 · No cover charge</small>
                {r === rate && <span>Pay your final bill via Swiggy</span>}
              </button>
            ))}
          </div>
        </div>
        <div className="book-dock">
          <button
            className="native-primary"
            data-hit="confirm"
            onClick={() => go('confirmed', { slot: active, walkIn: false, booked: true })}
          >
            Proceed to book
          </button>
        </div>
      </section>
    );
  return (
    <section className="md-page confirmation">
      <Head title="My bookings" back={() => go('atTable', { booked: true })} />
      <div className="md-book-yes">
        <Verify value={local / 940} />
        <h2>Table confirmed</h2>
        <p>Show this booking when you arrive.</p>
      </div>
      <div className="md-ticket" style={lift(ease(local, 160, 450))}>
        <Photo name="banquet" alt="Dinner at Terracotta Social" />
        <h3>Terracotta Social</h3>
        <div className="md-ticket-meta">
          <span>
            <CalendarDays />
            {date ? 17 + date + ' Dec' : 'Today'}
          </span>
          <span>
            <Clock3 />
            {slot}
          </span>
          <span>
            <UsersRound />
            {guests} {guests === 1 ? 'guest' : 'guests'}
          </span>
        </div>
        <div className="md-perf" />
        <div className="ticket-base">
          Booking ID <b>TS • 0712</b>
        </div>
      </div>
      <div className="book-dock booking-done">
        <button
          className="native-primary"
          data-hit="done"
          onClick={() => go('atTable', { booked: true })}
        >
          Done
        </button>
      </div>
    </section>
  );
}
export function Scanner({ local, back, next }) {
  const lock = ease(local, 1780, 450),
    pan = smooth(local, 0, 1950),
    travel = smooth(local, 290, 1580);
  return (
    <section className="md-scanner">
      <div className="camera-a">
        <Photo
          name="table"
          alt="MenuDot QR stand for Table 07"
          style={{
            transform:
              'translate(' +
              (pan - 1) * 14 +
              'px,' +
              (1 - pan) * 22 +
              'px) scale(' +
              (1.1 - 0.1 * pan) +
              ') rotate(' +
              (-3 + pan * 3) +
              'deg)',
          }}
        />
      </div>
      <Head title="Scan table QR" back={back} over />
      <div
        className="md-finder"
        style={{
          color: lock > 0.6 ? '#57f4b8' : 'white',
          transform: 'translate(-50%,-50%) scale(' + (1.06 - 0.06 * pan) + ')',
        }}
      >
        <i />
        <i />
        <i />
        <i />
        <span style={{ top: 6 + 88 * travel + '%', opacity: 1 - lock }} />
      </div>
      <div className="scan-result" style={lift(lock, 38)}>
        <Tick size={38} />
        <div>
          <small>Terracotta Social</small>
          <b>Table 07</b>
        </div>
        <button data-hit="open" onClick={next} aria-label="Open Table 07 menu">
          <ArrowRight size={23} />
        </button>
      </div>
    </section>
  );
}
