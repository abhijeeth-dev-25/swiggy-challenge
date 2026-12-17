import React, { useLayoutEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Send,
  ChevronRight,
  Link2,
  Languages,
  X,
  ArrowUp,
  Plus,
  Check,
  NotebookPen,
  ArrowRight,
  Utensils,
  SlidersHorizontal,
} from 'lucide-react';
import { DishGuide, Listen, spokenDetails } from './DishGuide.jsx';
import { Head, Mark, Photo, Face, Tick, Dietary, Action, lift } from './elements.jsx';
import { money, ease, languages, diners, dishes } from './journey.mjs';
import {
  copy,
  interpret,
  describe,
  heatFor,
  question,
  scripted,
  requestedLanguage,
  scenario,
} from './assistant.mjs';
export function Menu({ go, back, choices }) {
  const open = (item) =>
    go('ask', {
      history: [{ intent: 'taste', item }],
      side: false,
      draft: '',
      lang: choices.lang || 'en',
    });
  const ask = () =>
    go('ask', { history: undefined, side: false, draft: '', lang: choices.lang || 'en' });
  return (
    <section className="md-page menu">
      <Head
        title="Terracotta Social"
        sub="Table 07"
        back={back}
        aside={
          <span className="md-online">
            <i /> Connected
          </span>
        }
      />
      <div className="md-pad">
        <h2>On the menu</h2>
        <button className="md-feature" onClick={() => open('dosa')}>
          <Photo name="dosa" alt="Crisp podi masala dosa with chutneys" />
          <span className="md-badge">House favourite</span>
        </button>
        <button className="md-dishname" onClick={() => open('dosa')}>
          <Dietary />
          <b>Podi masala dosa</b>
          <b>₹129</b>
        </button>
        <button className="md-question" onClick={ask} data-hit="ask">
          <Mark size={31} />
          <span>
            Ask MenuDot <small>A veg dish under ₹150?</small>
          </span>
          <ChevronRight size={19} />
        </button>
        <div className="md-mini-list">
          {diners.slice(0, 2).map((d, i) => (
            <button key={d.key} onClick={() => open(d.photo)}>
              <Photo name={d.photo} />
              <span>
                <Dietary veg={i === 1} />
                {d.dish}
              </span>
              <b>{money(d.price)}</b>
              <ChevronRight size={15} />
            </button>
          ))}
        </div>
        <button
          className="menu-more"
          onClick={() =>
            go('ask', {
              history: [{ intent: 'compare', item: 'dosa', options: ['dosa', 'bowl'] }],
              draft: '',
              side: false,
              lang: choices.lang || 'en',
            })
          }
        >
          <SlidersHorizontal size={16} /> Compare vegetarian dishes <ChevronRight size={16} />
        </button>
      </div>
    </section>
  );
}
function DishCard({ item, lang, add, featured, side, primary, remove }) {
  const d = dishes[item];
  return (
    <div className={'chat-dish' + (featured ? ' featured' : '')}>
      {featured && <Photo name={item} alt={d.dish} />}
      <div className="chat-food">
        {!featured && <Photo name={item} />}
        <div>
          <b>
            <Dietary veg={item !== 'biryani'} />
            {d.dish}
          </b>
          <small>
            <strong>{money(d.price)}</strong>
            <i />
            {heatFor(item, lang)}
          </small>
        </div>
        <button
          aria-label={'Add ' + d.dish}
          data-hit={primary ? 'add' : undefined}
          onClick={() => add(item)}
        >
          {copy('add', lang)} <Plus size={13} strokeWidth={2.5} />
        </button>
      </div>
      {item === 'dosa' && side && (
        <div className="kitchen-note">
          <NotebookPen size={18} />
          <div>
            <small>{copy('note', lang)}</small>
            {copy('side', lang)}
          </div>
          <button onClick={remove} aria-label="Remove kitchen note">
            <X size={17} />
          </button>
        </div>
      )}
    </div>
  );
}
function Locale({ show, close, lang, change }) {
  return (
    <div
      className="md-overlay"
      style={{ background: 'rgba(0,0,0,' + show * 0.68 + ')' }}
      onClick={close}
      onKeyDown={(e) => {
        if (e.key === 'Escape') close();
      }}
    >
      <div
        className="md-sheet"
        role="dialog"
        aria-label="Choose language"
        style={{ transform: 'translateY(' + (1 - show) * 101 + '%)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md-sheet-top">
          <h2>Menu language</h2>
          <button onClick={close} aria-label="Close">
            <X size={20} />
          </button>
        </div>
        {Object.entries(languages).map(([code, [native, title]]) => (
          <button
            key={code}
            data-hit={code}
            aria-pressed={lang === code}
            className={'md-locale' + (code === lang ? ' selected' : '')}
            onClick={() => change(code)}
          >
            <span lang={code}>{native}</span>
            {code !== 'en' && <small>{title}</small>}
            {code === lang && <Tick size={21} />}
          </button>
        ))}
      </div>
    </div>
  );
}
export function Guide({ id, go, local, lang, choices, choose, freeze, manual, reduced }) {
  const selecting = id === 'language',
    scene = selecting ? choices.returnScene || 'region' : id;
  const history = choices.history?.length ? choices.history : scripted(scene);
  const last = history.at(-1),
    side = choices.side ?? scene === 'mild';
  const detail = last.intent === 'taste' || last.intent === 'region';
  const { text, cards, rows } = describe(last, lang, choices);
  const spoken = [text, detail ? spokenDetails(last, lang, side) : rows.flat().join(' ')].join(' ');
  const show = selecting
    ? ease(local, 0, 335)
    : id === 'answer' && !choices.history
      ? 1 - ease(local, 0, 255)
      : 0;
  const [pending, wait] = useState(false);
  const list = useRef(null),
    sent = useRef(null);
  const draft = choices.draft || '';
  const t = (key) => copy(key, lang);
  const previous = history.slice(0, -1);
  const scriptedTurn = !manual && !selecting && !reduced && !choices.history;
  const continuing = id === 'mild' && last.intent === 'region';
  const animatedHeat = scriptedTurn && ['taste', 'region'].includes(id);
  const appear =
    scriptedTurn && !continuing
      ? ease(local, id === 'answer' ? 60 : id === 'ask' ? 865 : 490, 350)
      : pending
        ? 0
        : 1;
  useLayoutEffect(() => {
    const el = list.current;
    // Keep the composer still. Only the conversation scrolls when a reply arrives.
    const current = el.querySelector('.chat-current');
    el.scrollTop = detail ? current.offsetTop : el.scrollHeight;
    el.parentElement.querySelector('.chat-suggestions').scrollLeft = 0;
  }, [history.length, lang, pending, last.query, last.intent, detail, appear === 1]);
  useLayoutEffect(() => () => clearTimeout(sent.current), []);
  function send(turn, locale = lang) {
    if (!turn || pending) return;
    freeze();
    const wantsSide = turn.intent === 'mild' || turn.side;
    choose({
      history: [...history, turn].slice(-16),
      draft: '',
      lang: locale,
      side: !!(wantsSide || side),
    });
    if (!reduced) {
      wait(true);
      sent.current = setTimeout(() => wait(false), 330);
    }
  }
  function quick(intent) {
    if (intent === 'region') {
      const previousComparison = history.findLast((turn) => turn.intent === 'region');
      return send(previousComparison || scenario.region[0]);
    }
    const item = last.item;
    const options = [item, item === 'dosa' ? 'bowl' : 'dosa'];
    send({ intent, item, ...(intent === 'compare' ? { options } : {}) });
  }
  function submit(e) {
    e.preventDefault();
    if (!draft.trim()) return;
    const code = requestedLanguage(draft);
    const parsed = interpret(draft, last);
    if (code && parsed.intent === 'unknown') {
      go('answer', { history, lang: code, side, draft: '' });
      return;
    }
    send(parsed, code);
  }
  function langPick(code) {
    go('answer', { history, lang: code, side });
  }
  function add(item) {
    go('invite', { history, lang, main: item, side: side && item === 'dosa', draft: '' });
  }
  const hasPick = cards.length === 1;
  const shortcuts =
    last.intent === 'budget'
      ? ['taste', 'compare', 'price']
      : last.intent === 'taste' && last.item === 'dosa'
        ? ['region', 'allergies', 'price']
        : last.intent === 'region'
          ? ['taste', 'price', 'allergies']
          : last.intent === 'unknown' || last.intent === 'none' || last.intent === 'allergies'
            ? ['veg', 'taste', 'price']
            : last.intent === 'price'
              ? ['taste', 'compare', 'allergies']
              : ['price', 'taste', 'allergies'];
  const questionText = question(last, lang);
  return (
    <section className="md-page guide">
      <Head
        back={() => go('menu')}
        title="Ask MenuDot"
        sub="Table 07 · Terracotta Social"
        aside={
          <button
            className="md-language"
            onClick={() => go('language', { history, side })}
            data-hit="language"
          >
            <Languages size={17} />
            <span lang={lang}>{languages[lang][0]}</span>
            <ChevronDown size={14} />
          </button>
        }
      />
      <div
        className="chat-stream native-scroll"
        role="log"
        aria-label="Menu conversation"
        ref={list}
        lang={lang}
      >
        <div className="menu-source">
          <Utensils size={13} /> Restaurant menu
        </div>
        {previous.map((turn, i) => (
          <div key={i} className="chat-prior">
            <div className="chat-query">{question(turn, lang)}</div>
            <div className="chat-summary">
              <Mark size={20} />
              <span>{describe(turn, lang, choices).text}</span>
            </div>
          </div>
        ))}
        <div
          className={'chat-current' + (detail ? ' chat-focus' : '')}
          key={[last.intent, last.query, lang, history.length].join('-')}
        >
          <div
            className="chat-query md-prompt"
            style={lift(scriptedTurn && !continuing ? ease(local, 0, 285) : 1, 7)}
          >
            {questionText}
          </div>
          <div className="chat-agent">
            <Mark size={22} />
            MenuDot
            <Listen lang={lang} reply={spoken} paused={selecting} disabled={pending || appear === 0} />
          </div>
          {appear === 0 && (
            <div className="chat-typing" aria-label="Preparing reply">
              {[0, 1, 2].map((i) => (
                <i key={i} style={{ opacity: 0.56 + 0.4 * Math.sin(local / 75 - i) }} />
              ))}
            </div>
          )}
          {!pending && (
            <div className="chat-response" style={lift(appear, 12)}>
              <p>{text}</p>
              {detail && (
                <DishGuide
                  turn={last}
                  lang={lang}
                  side={side}
                  add={add}
                  heatProgress={animatedHeat ? ease(local, 740, 850) : 1}
                  selectProgress={scriptedTurn && continuing ? ease(local, 0, 300) : 1}
                  setSide={(value) => {
                    freeze();
                    choose({ history, lang, side: value });
                  }}
                />
              )}
              {rows.length > 0 && (
                <div className="chat-math">
                  {rows.map(([label, amount]) => (
                    <div key={label}>
                      {label}
                      <b>{amount}</b>
                    </div>
                  ))}
                </div>
              )}
              {!detail &&
                cards.map((item, i) => (
                  <DishCard
                    key={item}
                    {...{ item, lang, add, side }}
                    primary={i === 0}
                    remove={() => {
                      freeze();
                      choose({ history: history.filter((turn) => turn.intent !== 'mild'), side: false });
                    }}
                    featured={hasPick && last.intent === 'budget' && previous.length === 0}
                  />
                ))}
              {last.intent === 'budget' && last.cap && cards.length === 1 && lang === 'en' && (
                <div className="cap-check">
                  <Check size={17} />
                  {last.cap === dishes[last.item].price
                    ? 'Exactly on budget'
                    : money(last.cap - dishes[last.item].price) + ' under your budget'}{' '}
                  <span>Dish only</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <div className="chat-dock" lang={lang}>
        <div className="chat-suggestions native-scroll">
          {shortcuts.map((key) => (
            <button key={key} data-hit={key} disabled={pending} onClick={() => quick(key)}>
              {t(key === 'region' ? 'home' : key)}
              {key === shortcuts[0] && <ArrowRight size={14} />}
            </button>
          ))}
        </div>
        <form onSubmit={submit}>
          <input
            aria-label="Ask about the menu"
            maxLength={180}
            placeholder={t('input')}
            value={draft}
            onFocus={freeze}
            autoComplete="off"
            enterKeyHint="send"
            onChange={(e) => choose({ draft: e.target.value })}
          />
          <button type="submit" aria-label="Send question" disabled={!draft.trim() || pending}>
            <ArrowUp size={22} strokeWidth={2.5} />
          </button>
        </form>
      </div>
      {show > 0 && (
        <Locale
          show={show}
          close={() => go(choices.returnScene || 'region', { lang })}
          lang={lang}
          change={langPick}
        />
      )}
    </section>
  );
}
export function Invite({ go, next, bill, choices }) {
  return (
    <section className="md-page invite">
      <Head title="Table 07" sub="Terracotta Social" back={() => go('answer')} />
      <div className="md-pad">
        <div className="md-added">
          <Photo name={bill.me.photo} />
          <div>
            <b>{bill.me.dish}</b>
            <small>
              Meera{(choices.side ?? true) && bill.me.photo === 'dosa' ? ' · Podi on the side' : ''}
            </small>
          </div>
          <strong>{money(bill.me.price)}</strong>
          <Tick size={21} />
        </div>
        <div className="md-invite-info">
          <span className="chain">
            <Link2 size={28} />
          </span>
          <h2>{bill.friends.length ? 'Invite your friends' : 'Dining solo'}</h2>
          <p>
            {bill.friends.length
              ? 'Share this table’s menu so everyone can add their own dishes.'
              : 'Your dish is ready for review.'}
          </p>
        </div>
        <div className="md-invitees">
          {bill.friends.map((d) => (
            <div key={d.key}>
              <Face person={d} size={43} />
              <b>{d.name}</b>
              <Tick size={19} />
            </div>
          ))}
        </div>
      </div>
      <Action
        onClick={next}
        icon={<Send size={19} />}
        hint="invite"
        sub="Link expires when the table closes"
      >
        {bill.friends.length ? 'Share table link' : 'View my order'}
      </Action>
    </section>
  );
}
