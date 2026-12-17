import React, { useState } from 'react';
import {
  ChevronRight,
  ChevronDown,
  Flame,
  Menu as List,
  Search,
  Mic,
  Info,
  Star,
  Heart,
  CookingPot,
  Salad,
  Zap,
  RotateCcw,
  BadgePercent,
  PartyPopper,
  ConciergeBell,
  TicketPercent,
  Store,
  ChefHat,
  LayoutGrid,
  ArrowLeft,
  Share2,
  Maximize2,
  MapPin,
  Phone,
  X,
  ArrowRight,
  Utensils,
} from 'lucide-react';
import { DineCashMark, QRMark, Wallet } from './DineCash.jsx';
import { Photo } from './elements.jsx';
import { ease, dineCashRate, cashText } from './journey.mjs';
import { ServiceArt, Festival, GoldTicket } from './Campaign.jsx';
import { food } from '../fixtures/staged.js';

const foodLinks = [
  ['Food', CookingPot],
  ['Bolt', Zap],
  ['99 store', Store],
  ['EatRight', Salad],
  ['Reorder', RotateCcw],
];
const dineLinks = [
  ['Dineout', ConciergeBell],
  ['Vouchers', TicketPercent],
  ['Scan table', QRMark],
  ['Scenes', PartyPopper],
  ['My corner', Heart],
];
const filters = [
  ['All', LayoutGrid],
  ['99 Store', Store],
  ['Offers', BadgePercent],
  ['Bolt', Zap],
  ['Gourmet', ChefHat],
  ['Under ₹200', Salad],
];
const delivery = [
  ['Burger House', 'burger', '4.5', '35–40', 'Burgers'],
  ['Domino’s Pizza', 'pizza', '4.3', '25–30', 'Pizzas'],
  ['Green Bowl', 'bowl', '4.3', '30–40', 'Salads'],
  [food.name, 'biryani', food.rating, '25–30', 'Biryani'],
];
const moods = [
  ['Near me', 'dining'],
  ['Top cafés', 'coffee'],
  ['Family dining', 'pizza'],
  ['Rooftop', 'cafe'],
];
const intents = {
  Instamart: 'Grocery delivery is outside this dining demo.',
  Scenes: 'Live events are outside this dining demo.',
  'Voice search': 'Type a search to explore the sample restaurants.',
  Share: 'Terracotta Social · Madhapur, Hyderabad',
  Directions: 'Terracotta Social · Madhapur, Hyderabad',
  'Call restaurant': 'This is a sample restaurant. Calls are disabled.',
  Home: 'Hyderabad, Telangana',
  'Swiggy One': 'Explore dining offers with your table booking.',
  'My corner': 'Find your saved restaurant and table booking here.',
  Vouchers:
    'DINETREAT is a sample promotion for eligible venues. Terracotta Social has its own booking offer.',
  'Pay bill now': 'Open Dineout and tap Scan table to join the table before paying.',
};
export function Sheet({ title, close, children }) {
  return (
    <div
      className="md-overlay native-shade"
      onClick={close}
      onKeyDown={(e) => {
        if (e.key === 'Escape') close();
      }}
    >
      <div className="md-sheet" role="dialog" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <div className="md-sheet-top">
          <h2>{title}</h2>
          <button aria-label="Close" onClick={close}>
            <X size={19} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
export function Explore({ id, go, freeze, local, choices, choose, slot, manual, reduced }) {
  const booked = id === 'atTable' || Boolean(choices.booked),
    dine = id === 'dine' || id === 'atTable',
    [sheet, setSheet] = useState(''),
    [query, search] = useState(''),
    [veg, toggle] = useState(false),
    [filter, setFilter] = useState(0),
    [fast, setFast] = useState(false),
    [card, setCard] = useState(0);
  const open = (v) => {
    freeze();
    setSheet(v);
  };
  const scan = () => go('scan', { walkIn: !booked, booked });
  const showCash = (viewCash) => {
    freeze();
    choose({ viewCash, booked });
  };
  const highlight =
    booked && !manual && !reduced
      ? Math.sin(Math.PI * Math.min(1, Math.max(0, (local - 800) / 1500)))
      : 0;
  const venue = () => go('venue', { walkIn: false, booked });
  const foodMenu = () => go('food-menu');
  const direct = (key) => {
    if (key === 'Food') return dine ? go('home') : foodMenu();
    if (key === 'Dineout')
      return dine
        ? document
            .querySelector('.current .discovery-scroll')
            ?.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' })
        : go('dine');
    if (key === 'Scan table') return scan();
    if (!dine && foodLinks.some(([name]) => key === name)) return foodMenu();
    open(key);
  };
  const results = delivery
    .filter(
      (v, i) =>
        (!veg || (i !== 3 && i !== 0)) &&
        (!fast || i === 1 || i === 3) &&
        (!filter || [[], [1, 2], [0, 2], [1, 3], [0, 1], [1, 2]][filter].includes(i)),
    )
    .sort((a, b) => (fast ? a[3].localeCompare(b[3]) : 0));
  const matches = dine
    ? /terra|hyd|madha|social|dosa|resta|cafe/i.test(query) ||
      'terracotta social madhapur hyderabad'.includes(query.toLowerCase())
      ? ['Terracotta Social']
      : []
    : delivery.filter((v) => v.join(' ').toLowerCase().includes(query.toLowerCase())).map((v) => v[0]);
  if (dine && choices.viewCash)
    return <Wallet fromHome choices={choices} back={() => showCash(false)} freeze={freeze} />;
  return (
    <section className={'md-page discover ' + (dine ? 'night' : 'purple')}>
      <div className="discovery-scroll native-scroll">
        <div className="native-top">
          <button className="native-address" onClick={() => open('Home')}>
            <b>
              Home <ChevronRight size={16} strokeWidth={3} />
            </b>
            <span>Hyderabad, Telangana</span>
          </button>
          <button aria-label="Swiggy One" onClick={() => open('Swiggy One')}>
            <span className="campaign-one">
              FREE<b>one</b>
            </span>
          </button>
          <button className="native-profile" aria-label="My corner" onClick={() => open('My corner')}>
            <Flame fill="#fc5727" size={21} stroke="none" />
            <List size={15} />
          </button>
        </div>
        <nav className="native-tabs" aria-label="Swiggy services">
          {['Food', 'Instamart', 'Dineout', 'Scenes'].map((name) => (
            <button
              key={name}
              data-hit={name.toLowerCase()}
              aria-label={name}
              aria-current={name === (dine ? 'Dineout' : 'Food') ? 'page' : undefined}
              onClick={() => direct(name)}
            >
              <ServiceArt name={name} />
              {name}
            </button>
          ))}
        </nav>
        <div className="native-tools">
          <div className="native-search">
            <Search size={20} />
            <input
              type="search"
              aria-label="Search restaurants"
              placeholder={dine ? 'Search for localities' : "Try 'Something light to eat'"}
              onFocus={freeze}
              value={query}
              onChange={(e) => search(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && matches.length) (dine ? venue : () => open(matches[0]))();
                if (e.key === 'Escape') search('');
              }}
            />
            {!dine && (
              <button aria-label="Voice search" onClick={() => open('Voice search')}>
                <Mic size={19} strokeWidth={2.5} />
              </button>
            )}
          </div>
          {dine ? (
            <button
              className="cash-shortcut"
              aria-label="Open DineCash"
              data-hit="cash"
              onClick={() => showCash(true)}
            >
              <DineCashMark size={25} />
              <b>{choices.credit ? cashText(choices.credit.balance) : 'DineCash'}</b>
            </button>
          ) : (
            <button
              className="veg-only"
              aria-pressed={veg}
              onClick={() => {
                freeze();
                toggle(!veg);
              }}
            >
              VEG
              <i />
            </button>
          )}
          {query && (
            <div className="native-search-results">
              {matches.length ? (
                matches.map((name) => (
                  <button key={name} onClick={dine ? venue : () => open(name)}>
                    <Utensils size={17} />
                    {name}
                    <ChevronRight size={17} />
                  </button>
                ))
              ) : (
                <p>No matches in this demo.</p>
              )}
            </div>
          )}
        </div>
        {dine ? (
          <div className="dine-body" style={{ opacity: 0.4 + 0.6 * ease(local, 0, 300) }}>
            {booked && (
              <button
                className="upcoming"
                aria-label="View confirmed booking"
                onClick={() => go('confirmed', { booked: true })}
              >
                <Photo name="banquet" />
                <span>
                  <b>Terracotta Social</b>
                  <small>
                    {choices.date ? 17 + choices.date + ' Dec' : 'Today'} · {slot} ·{' '}
                    {choices.guests || 3} {choices.guests === 1 ? 'guest' : 'guests'}
                  </small>
                </span>
                <em>Confirmed</em>
                <ChevronRight size={16} />
              </button>
            )}
            <div
              className="native-offers native-scroll"
              onScroll={(e) =>
                setCard(
                  e.currentTarget.scrollLeft >=
                    e.currentTarget.scrollWidth - e.currentTarget.clientWidth - 1
                    ? 2
                    : Math.round(e.currentTarget.scrollLeft / 321),
                )
              }
            >
              {['voucher', 'banquet', 'dosa'].map((name, i) => (
                <button
                  key={name}
                  data-hit={i === 0 ? 'book' : undefined}
                  className={'dine-promo ' + (i === 0 ? 'gold' : '')}
                  onClick={venue}
                >
                  {i === 0 ? <GoldTicket /> : <Photo name={name} />}
                  <b>
                    {booked
                      ? [
                          'Save with code ‘DINETREAT’',
                          'Terracotta Social · Madhapur',
                          'Taste Hyderabad with friends',
                        ][i]
                      : [
                          <>
                            Save Big With
                            <br /> Code ‘DINETREAT’
                          </>,
                          <>
                            Terracotta Social
                            <br /> Madhapur
                          </>,
                          <>
                            Taste Hyderabad
                            <br /> with friends
                          </>,
                        ][i]}
                  </b>
                  {!booked && <span>{i === 0 ? 'Book a Table' : 'View restaurant'}</span>}
                </button>
              ))}
            </div>
            <div className="native-dots">
              {[0, 1, 2].map((i) => (
                <button
                  key={i}
                  aria-label={'Offer ' + (i + 1)}
                  aria-pressed={i === card}
                  onClick={(e) => {
                    freeze();
                    e.currentTarget.parentElement.previousElementSibling.scrollTo({
                      left: i * 321,
                      behavior: 'smooth',
                    });
                  }}
                />
              ))}
            </div>
            <h3>What’s your mood today?</h3>
            <div className="moods native-scroll">
              {moods.map(([name, art]) => (
                <button key={name} onClick={venue}>
                  <span>{name}</span>
                  <Photo name={art} />
                </button>
              ))}
            </div>
            <button className="quick-venue" onClick={venue}>
              <Photo name="banquet" />
              <span>
                <b>Terracotta Social</b>
                <small>Madhapur · 3.2 km</small>
              </span>
              <ChevronRight />
            </button>
          </div>
        ) : (
          <>
            <div className="native-filters native-scroll">
              {filters.map(([name, Icon], i) => (
                <button
                  key={name}
                  aria-pressed={filter === i}
                  onClick={() => {
                    freeze();
                    setFilter(i);
                    setFast(false);
                  }}
                >
                  <Icon size={20} />
                  {name}
                </button>
              ))}
            </div>
            <button
              className="native-sale"
              onClick={() => {
                freeze();
                setFilter(2);
              }}
            >
              <Festival />
            </button>
            <div className="food-restaurants">
              <div>
                {['Top rated', 'Fast delivery'].map((v, i) => (
                  <button
                    key={v}
                    aria-pressed={fast === !!i}
                    onClick={() => {
                      freeze();
                      setFast(!!i);
                      setFilter(0);
                    }}
                  >
                    {v}
                  </button>
                ))}
              </div>
              <div className="food-list native-scroll">
                {results.map(([name, art, rating, time, cat]) => (
                  <button key={name} onClick={name === food.name ? foodMenu : () => open(name)}>
                    <div className="restaurant-deal">
                      <Photo name={art} />
                      <strong>
                        {art === 'pizza' ? 'ITEMS AT ₹68' : art === 'burger' ? '60% OFF' : '50% OFF'}
                      </strong>
                    </div>
                    <b>{name}</b>
                    <span>
                      <Star fill="#00825c" size={12} />
                      {rating} · {time} mins
                    </span>
                    <small>{cat}</small>
                  </button>
                ))}
              </div>
              <button className="quick-venue" onClick={foodMenu}>
                <Photo name="biryani" />
                <span>
                  <b>{food.name}</b>
                  <small>Chicken biryani · ₹279</small>
                </span>
                <ChevronRight />
              </button>
            </div>
          </>
        )}
      </div>
      <nav className="native-nav" aria-label="Explore">
        {(dine ? dineLinks : foodLinks).map(([name, Icon], i) =>
          name === 'Scan table' ? (
            <button
              key={name}
              className="table-scan"
              data-hit="scan"
              aria-label="Scan table QR"
              onClick={scan}
              style={{ '--scan-glow': highlight }}
            >
              <span>
                <Icon size={29} />
              </span>
              {name}
            </button>
          ) : (
            <button
              key={name}
              aria-label={name + ' shortcut'}
              onClick={() => direct(name)}
              aria-current={!i ? 'page' : undefined}
            >
              <Icon size={21} />
              {name}
            </button>
          ),
        )}
      </nav>
      {sheet && (
        <Sheet title={sheet} close={() => setSheet('')}>
          <p>
            {intents[sheet] || 'Try the delivery checkout with a sample order from ' + food.name + '.'}
          </p>
          {sheet === 'My corner' && choices.liked && (
            <button className="quick-venue" onClick={venue}>
              <Photo name="banquet" />
              <b>Terracotta Social</b>
              <Heart size={18} fill="#eb7257" />
            </button>
          )}
          <button
            className="native-primary"
            onClick={dine ? venue : intents[sheet] ? () => go('dine') : foodMenu}
          >
            {dine ? 'See Terracotta Social' : intents[sheet] ? 'Explore Dineout' : 'Try food delivery'}{' '}
            <ArrowRight size={18} />
          </button>
        </Sheet>
      )}
    </section>
  );
}

export function Venue({ back, next, local, choices, choose, go, freeze }) {
  const [sheet, set] = useState(''),
    [photo, pick] = useState(0);
  const show = (key) => {
    freeze();
    set(key);
  };
  const gallery = ['banquet', 'cafe', 'dosa', 'biryani'];
  const showCash = (viewCash) => {
    freeze();
    choose({ viewCash });
  };
  if (choices.viewCash)
    return <Wallet fromHome choices={choices} back={() => showCash(false)} freeze={freeze} />;
  const book = () => (choices.booked ? go('confirmed') : next());
  return (
    <section className="md-page native-venue">
      <div className="venue-hero">
        <Photo
          name="banquet"
          alt="A table full of dishes"
          style={{ transform: 'scale(' + (1.04 - 0.04 * ease(local, 0, 3000)) + ')' }}
        />
        <div className="hero-tools">
          <button aria-label="Back" onClick={back}>
            <ArrowLeft size={21} />
          </button>
          <button
            aria-label="Save restaurant"
            aria-pressed={!!choices.liked}
            onClick={() => {
              freeze();
              choose({ liked: !choices.liked });
            }}
          >
            <Heart fill={choices.liked ? '#fa7059' : 'none'} size={19} />
          </button>
          <button aria-label="Share" onClick={() => show('Share')}>
            <Share2 size={18} />
          </button>
        </div>
        <div className="hero-base">
          <button aria-label="Full photo" onClick={() => show('Gallery')}>
            <Maximize2 size={15} />
          </button>
          <button onClick={() => show('Gallery')}>
            View Gallery <ChevronRight size={14} />
          </button>
        </div>
      </div>
      <div className="venue-about">
        <div className="venue-rating">
          <b>
            4.5 <Star size={12} fill="currentColor" />
          </b>
          <small>1.2K ratings</small>
        </div>
        <h2>Terracotta Social</h2>
        <p>
          3.2 km · Madhapur, Hyderabad <ChevronDown size={14} />
        </p>
        <small>South Indian, North Indian | ₹1,400 for two</small>
        <div>
          <button onClick={() => show('Hours')}>
            <em>Open</em> till 11:30 PM <ChevronDown size={13} />
          </button>
          <button aria-label="Directions" onClick={() => show('Directions')}>
            <MapPin size={16} />
          </button>
          <button aria-label="Call restaurant" onClick={() => show('Call restaurant')}>
            <Phone size={15} />
          </button>
        </div>
      </div>
      <button className="venue-offer" onClick={book}>
        <TicketPercent size={24} />
        <span>
          <b>JUST FOR YOU</b>
          <small>Get 30% off up to ₹60 with a booking</small>
        </span>
        <ChevronRight size={17} />
      </button>
      <div className="venue-dock">
        <button className="venue-reward" onClick={() => showCash(true)}>
          <DineCashMark size={23} /> Earn {dineCashRate}% DineCash on bill payment <Info size={16} />
        </button>
        <div>
          <button onClick={book} data-hit="reserve">
            {choices.booked ? 'View booking' : 'Book a table'}
          </button>
          <button onClick={() => show('Pay bill now')}>Pay bill now</button>
        </div>
      </div>
      {sheet && (
        <Sheet title={sheet} close={() => set('')}>
          {sheet === 'Gallery' ? (
            <>
              <Photo name={gallery[photo]} className="gallery-active" alt="Restaurant gallery" />
              <div className="gallery-thumbs">
                {gallery.map((art, i) => (
                  <button key={art} aria-label={'View photo ' + (i + 1)} onClick={() => pick(i)}>
                    <Photo name={art} />
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <p>{intents[sheet] || 'Daily · 11:00 AM to 11:30 PM'}</p>
              <button
                className="native-primary"
                onClick={sheet === 'Pay bill now' ? () => go('dine') : () => set('')}
              >
                {sheet === 'Pay bill now' ? 'Open Dineout' : 'Done'}
              </button>
            </>
          )}
        </Sheet>
      )}
    </section>
  );
}
