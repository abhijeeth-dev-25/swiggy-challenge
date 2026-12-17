import React, { useEffect, useRef, useState } from 'react';
import { Check, NotebookPen, SlidersHorizontal, Volume2, Square, Utensils } from 'lucide-react';
import { Photo, Dietary } from './elements.jsx';
import { dishes, languages, money } from './journey.mjs';
import { copy, heatFor } from './assistant.mjs';
import { label, details } from './dishNotes.mjs';

// Only speak on a diner’s explicit tap. Never send a menu question to a remote voice.
export function Listen({ lang, reply, paused, disabled }) {
  const [active, setActive] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const utterance = useRef(null);
  function stop() {
    if (!utterance.current) return;
    utterance.current = null;
    window.speechSynthesis?.cancel();
    setActive(false);
  }
  useEffect(() => {
    window.speechSynthesis?.getVoices();
    if (paused) stop();
    return stop;
  }, [paused, lang, reply]);
  useEffect(() => {
    if (!unavailable) return;
    const timer = setTimeout(() => setUnavailable(false), 2600);
    return () => clearTimeout(timer);
  }, [unavailable]);
  function speak() {
    if (active) return stop();
    const synth = window.speechSynthesis;
    const voices = synth
      ?.getVoices()
      ?.filter((v) => v.localService && v.lang.toLowerCase().split(/[-_]/)[0] === lang);
    if (!voices?.length || !window.SpeechSynthesisUtterance) return setUnavailable(true);
    const msg = new SpeechSynthesisUtterance(reply);
    msg.voice = voices.find((v) => v.lang.toLowerCase() === lang + '-in') || voices[0];
    msg.lang = msg.voice.lang;
    msg.onend = msg.onerror = (event) => {
      if (utterance.current !== msg) return;
      utterance.current = null;
      setActive(false);
      if (event.type === 'error') setUnavailable(true);
    };
    utterance.current = msg;
    setUnavailable(false);
    setActive(true);
    synth.speak(msg);
  }
  return (
    <div className="chat-listen">
      <button
        type="button"
        onClick={speak}
        disabled={disabled}
        aria-pressed={active}
        aria-label={label(active ? 'stop' : 'listen', lang)}
      >
        {active ? <Square size={14} fill="currentColor" /> : <Volume2 size={20} strokeWidth={2} />}
      </button>
      {unavailable && <span role="status">{label('noVoice', lang)}</span>}
    </div>
  );
}

function Chilli({ lit, reveal }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="21"
      height="21"
      fill="none"
      className={lit ? 'lit' : ''}
      style={
        lit
          ? {
              opacity: 0.42 + 0.58 * reveal,
              transform: 'translateY(' + (1 - reveal) * 3 + 'px) scale(' + (0.85 + 0.15 * reveal) + ')',
            }
          : undefined
      }
    >
      <path
        d="M14.6 7.3c-2 1.1-2.3 3.1-3.5 5.4-1.8 3.4-4.8 5.9-8.4 7.4-.8.4-.6 1.3.4 1.3 7.4.2 15-3.2 16.6-9.6.6-2.9-2.4-5.8-5.1-4.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill={lit ? 'currentColor' : 'none'}
      />
      <path
        d="M12.8 9.3c1.8.3 3.4 1 4.2 2.9M16.4 6.6c.1-2.6 1.9-4.2 4.4-4.1"
        stroke={lit ? '#9ac987' : 'currentColor'}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
function Heat({ n, progress = 1 }) {
  return (
    <span className="dish-heat" aria-label={n + '/5'}>
      <span aria-hidden="true">
        {[1, 2, 3, 4, 5].map((i) => (
          <Chilli key={i} lit={i <= n} reveal={Math.min(1, Math.max(0, progress * n - i + 1))} />
        ))}
      </span>
      <b>
        {n}
        <span>/5</span>
      </b>
    </span>
  );
}
export function spokenDetails(turn, lang, side) {
  const { item, intent, usual } = turn;
  const info = details(item, lang);
  const t = (key) => label(key, lang);
  const extra =
    intent === 'region'
      ? [t('usual'), usual + '/5', t('locality'), info.heat + '/5']
      : [info.portion, heatFor(item, lang), t('contents'), info.ingredients, t('with'), info.sides];
  return [dishes[item].dish, ...extra, ...(item === 'dosa' && side ? [copy('side', lang)] : [])].join(
    '. ',
  );
}

export function DishGuide({ turn, lang, side, setSide, add, heatProgress = 1, selectProgress = 1 }) {
  const { item, city, usual, intent } = turn;
  const compare = intent === 'region';
  const t = (key) => label(key, lang);
  const dish = dishes[item],
    info = details(item, lang);
  const origin = city === 'Delhi' ? t('origin') : city;
  return (
    <div className={'dish-guide chat-dish' + (compare ? ' comparing' : '')}>
      <div className="dish-title">
        <Photo name={item} />
        <div>
          <b>
            <Dietary veg={item !== 'biryani'} />
            {dish.dish}
          </b>
          <small>{info.portion}</small>
        </div>
      </div>
      {compare ? (
        <div className="heat-compare">
          <div>
            <span>
              {t('usual')} {origin && <small>{origin}</small>}
            </span>
            <Heat n={usual} />
          </div>
          <div>
            <span>
              {t('house')}
              <small>{t('locality')}</small>
            </span>
            <Heat n={info.heat} progress={heatProgress} />
          </div>
        </div>
      ) : (
        <div className="dish-info">
          <div className="heat-level">
            <div>
              <small>{t('spice')}</small>
              <b>{heatFor(item, lang)}</b>
            </div>
            <Heat n={info.heat} progress={heatProgress} />
          </div>
          <div className="dish-ingredients">
            <small>{t('contents')}</small>
            {info.ingredients}
          </div>
          <div className="dish-sides">
            <Utensils size={15} />
            {t('with')} <b>{info.sides}</b>
          </div>
        </div>
      )}
      {item === 'dosa' && (
        <div className="podi-choice">
          <div className={'choice-label' + (side ? ' kitchen-note' : '')}>
            {side ? (
              <>
                <NotebookPen size={16} />
                {t('saved')}
              </>
            ) : (
              <>
                <SlidersHorizontal size={15} />
                {t('customise')}
              </>
            )}
          </div>
          <div className="serve-choice" role="group" aria-label={t('customise')}>
            {[false, true].map((v) => (
              <button
                key={String(v)}
                type="button"
                aria-pressed={side === v}
                data-hit={v ? 'mild' : 'regular'}
                onClick={() => setSide(v)}
              >
                <i>
                  {side === v && (
                    <Check
                      size={13}
                      strokeWidth={3.1}
                      style={{ transform: 'scale(' + selectProgress + ')' }}
                    />
                  )}
                </i>
                {v ? copy('side', lang) : t('regular')}
              </button>
            ))}
          </div>
        </div>
      )}
      <button
        className="add-choice"
        data-hit="add"
        aria-label={'Add ' + dish.dish}
        onClick={() => add(item)}
      >
        {copy('add', lang)} <i />
        {money(dish.price)}
      </button>
    </div>
  );
}
