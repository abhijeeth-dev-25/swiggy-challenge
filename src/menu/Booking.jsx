import React from 'react';
import {
  MapPin,
  ChevronDown,
  Utensils,
  Clock3,
  CalendarDays,
  TicketPercent,
  UsersRound,
  ScanLine,
  ArrowRight,
  ShoppingBag,
  ChevronRight,
  Navigation,
} from 'lucide-react';
import { Action, Head, Mark, Photo, Choice, Tick, Verify, lift } from './elements.jsx';
import { ease, smooth } from './journey.mjs';

export function Intro({ next, local }) {
  return (
    <section className="md-intro">
      <Photo
        name="friends"
        alt="Three friends reading the menu together"
        style={{ transform: 'scale(' + (1 + 0.038 * smooth(local, 0, 3900)) + ')' }}
      />
      <div className="intro-info">
        <div className="md-sign">
          <Mark size={31} /> MenuDot
        </div>
        <h2>
          Know the dish.
          <br />
          Know your <em>share.</em>
        </h2>
        <p>For Swiggy Dineout</p>
      </div>
      <Action onClick={next} hint="start">
        Open Swiggy
      </Action>
    </section>
  );
}
function Location() {
  return (
    <div className="md-location">
      <MapPin size={23} fill="var(--orange)" strokeWidth={1.8} color="var(--orange)" />
      <div>
        <b>
          Hyderabad <ChevronDown size={16} />
        </b>
        <small>Near CMRCET</small>
      </div>
      <span className="md-swiggy">Swiggy</span>
    </div>
  );
}
export function Explore({ id, go, next, local }) {
  const dining = id === 'dine';
  const p = dining ? ease(local, 0, 440) : 0;
  return (
    <section className="md-page explore">
      <Location />
      <nav className="md-service" aria-label="Services">
        <i style={{ transform: 'translateX(' + 100 * p + '%)' }} />
        <button onClick={() => (dining ? go('home') : go('food-menu'))} aria-pressed={!dining}>
          <ShoppingBag size={19} />
          Food
        </button>
        <button data-hit="dineout" onClick={() => !dining && go('dine')} aria-pressed={dining}>
          <Utensils size={19} />
          Dineout
        </button>
      </nav>
      <div className="explore-main" style={lift(dining ? ease(local, 40, 410) : 1, 20)}>
        {dining ? (
          <>
            <h2>Tables near you</h2>
            <div className="md-venue">
              <Photo name="cafe" alt="Terracotta Social dining room" />
              <div className="md-photo-offer">
                <TicketPercent size={17} /> ₹60 off with booking
              </div>
            </div>
            <div className="md-title-row">
              <h2>Terracotta Social</h2>
              <strong className="md-rating">4.5</strong>
            </div>
            <p>South Indian, biryani & bowls</p>
            <div className="md-info">
              <Navigation size={16} />
              <b>2.4 km</b>
              <i />
              ₹700 for two
            </div>
            <div className="md-nextslot">
              <Clock3 size={19} />
              Tables available this evening
            </div>
          </>
        ) : (
          <>
            <h2>What’s for dinner?</h2>
            <button className="md-food" onClick={() => go('food-menu')}>
              <Photo name="biryani" alt="Biryani" />
              <span>
                Deccan Biryani House<small>25–30 min delivery</small>
              </span>
              <ChevronRight />
            </button>
            <button className="md-discover" onClick={next}>
              <Photo name="dining" alt="A restaurant dining room" />
              <span>
                Going out tonight?
                <small>
                  Find a table with Dineout <ArrowRight size={17} />
                </small>
              </span>
            </button>
          </>
        )}
      </div>
      {dining ? (
        <Action hint="book" onClick={next}>
          Book a table
        </Action>
      ) : (
        <footer className="md-hometabs">
          <b>
            <ShoppingBag size={22} /> Food
          </b>
          <button onClick={next}>
            <Utensils size={22} />
            Dineout
          </button>
        </footer>
      )}
    </section>
  );
}

export function Booking({ id, go, next, back, local, slot, setSlot }) {
  const reserved = id === 'arrival';
  return (
    <section className="md-page booking">
      <Head title={reserved ? 'My booking' : 'Book a table'} back={back} />
      {reserved ? (
        <>
          <div className="md-book-yes">
            <Verify value={local / 960} />
            <h2>Table confirmed</h2>
            <p>Show this booking when you arrive.</p>
          </div>
          <div className="md-ticket" style={lift(ease(local, 160, 450))}>
            <Photo name="cafe" alt="Terracotta Social" />
            <h3>Terracotta Social</h3>
            <div className="md-ticket-meta">
              <span>
                <CalendarDays /> Today
              </span>
              <span>
                <Clock3 />
                {slot}
              </span>
              <span>
                <UsersRound />3 guests
              </span>
            </div>
            <div className="md-perf" />
            <div className="ticket-base">
              Booking ID <b>TS • 0712</b>
            </div>
          </div>
          <Action hint="scan" onClick={next} icon={<ScanLine size={23} />} sub="At the restaurant?">
            Scan table QR
          </Action>
        </>
      ) : (
        <>
          <div className="md-venue-mini">
            <Photo name="cafe" />
            <div>
              <h3>Terracotta Social</h3>
              <p>Hyderabad</p>
            </div>
          </div>
          <div className="md-options">
            <div className="slot-data">
              <CalendarDays />
              <div>
                <small>Date</small>
                <b>Today</b>
              </div>
              <UsersRound />
              <div>
                <small>Party size</small>
                <b>3 people</b>
              </div>
            </div>
            <h3>Dinner slots</h3>
            <div className="md-slots">
              {['7:00 pm', '7:30 pm', '8:00 pm'].map((s) => (
                <Choice
                  key={s}
                  label={s}
                  hint={slot === s ? 'slot' : undefined}
                  active={local >= 920 && slot === s}
                  onClick={() => setSlot(s)}
                />
              ))}
            </div>
            <div className="md-deal" style={lift(ease(local, 920, 430))}>
              <TicketPercent size={23} />
              <div>
                <b>₹60 off your bill</b>
                <small>Available with this booking</small>
              </div>
              <Tick size={19} />
            </div>
          </div>
          <Action hint="confirm" onClick={next}>
            Confirm booking
          </Action>
        </>
      )}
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
