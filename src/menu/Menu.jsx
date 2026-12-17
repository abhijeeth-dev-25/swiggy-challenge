import React from 'react';
import { ChevronDown, ChevronRight, Send, Flame, Wheat, Link2, Languages, X } from 'lucide-react';
import { Head, Mark, Photo, Face, Tick, Dietary, Action, lift } from './elements.jsx';
import { money, ease, languages, diners } from './journey.mjs';
export function Menu({ go, next, back }) {
  return (
    <section className="md-page menu">
      <Head
        title="Terracotta Social"
        sub="Table 07"
        back={back}
        aside={
          <span className="md-online">
            <i />
            Connected
          </span>
        }
      />
      <div className="md-pad">
        <h2>On the menu</h2>
        <button className="md-feature" onClick={next}>
          <Photo name="dosa" alt="Crisp podi masala dosa with chutneys" />
          <span className="md-badge">House favourite</span>
        </button>
        <button className="md-dishname" onClick={next}>
          <Dietary />
          <b>Podi masala dosa</b>
          <b>₹129</b>
        </button>
        <button className="md-question" onClick={next} data-hit="ask">
          <Mark size={26} />
          <span>
            Ask MenuDot<small>What does podi taste like?</small>
          </span>
          <ChevronRight size={19} />
        </button>
        <div className="md-mini-list">
          {diners.slice(0, 2).map((d, i) => (
            <div key={d.key}>
              <Photo name={d.photo} />
              <span>
                <Dietary veg={i === 1} />
                {d.dish}
              </span>
              <b>{money(d.price)}</b>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Guide({ id, back, go, next, local, lang, changeLanguage }) {
  const [name, , question, answer, heat, allergen] = languages[lang],
    choosing = id === 'language';
  const show = choosing ? ease(local, 0, 340) : id === 'answer' ? 1 - ease(local, 0, 270) : 0;
  const answerMotion = id === 'answer' ? ease(local, 0, 400) : 1;
  return (
    <section className="md-page guide">
      <Head
        back={() => go('menu')}
        title="Ask MenuDot"
        aside={
          <button className="md-language" onClick={() => go('language')} data-hit="language">
            <Languages size={17} />
            <span lang={lang}>{name}</span>
            <ChevronDown size={15} />
          </button>
        }
      />
      <div className="md-pad">
        <div className="md-prompt" lang={lang} style={lift(answerMotion, 7)}>
          {question}
        </div>
        <Photo className="md-answer-photo" name="dosa" alt="Podi masala dosa" />
        <div className="md-dishname">
          <Dietary />
          <b>Podi masala dosa</b>
          <b>₹129</b>
        </div>
        <div
          key={lang}
          lang={lang}
          style={lift(id === 'ask' ? ease(local, 160, 450) : answerMotion, 10)}
        >
          <p className="md-explain">{answer}</p>
          <div className="md-spice">
            <span>
              <Flame size={17} />
              {heat}
            </span>
            <span>
              <Wheat size={16} />
              {allergen}
            </span>
          </div>
        </div>
      </div>
      <Action
        onClick={() => go('invite')}
        hint="add"
        amount="₹129"
        sub={
          <>
            <Mark size={20} /> From Terracotta Social’s menu
          </>
        }
      >
        Add dosa
      </Action>
      {show > 0 && (
        <div
          className="md-overlay"
          style={{ background: 'rgba(30,18,21,' + show * 0.35 + ')' }}
          onClick={() => go(lang === 'en' ? 'ask' : 'answer')}
        >
          <div
            className="md-sheet"
            role="dialog"
            aria-label="Choose language"
            style={{ transform: 'translateY(' + (1 - show) * 101 + '%)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md-sheet-top">
              <h2>Language</h2>
              <button onClick={() => go(lang === 'en' ? 'ask' : 'answer')} aria-label="Close">
                <X size={20} />
              </button>
            </div>
            {Object.entries(languages).map(([code, [native, title]]) => (
              <button
                key={code}
                data-hit={code}
                className={'md-locale' + (code === lang ? ' selected' : '')}
                onClick={() => changeLanguage(code)}
              >
                <span lang={code}>{native}</span>
                {code !== 'en' && <small>{title}</small>}
                {code === lang && <Tick size={21} />}
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
export function Invite({ back, next, bill }) {
  return (
    <section className="md-page invite">
      <Head title="Table 07" sub="Terracotta Social" back={back} />
      <div className="md-pad">
        <div className="md-added">
          <Photo name="dosa" />
          <div>
            <b>Podi masala dosa</b>
            <small>Meera</small>
          </div>
          <strong>₹129</strong>
          <Tick size={21} />
        </div>
        <div className="md-invite-info">
          <span className="chain">
            <Link2 size={28} />
          </span>
          <h2>Invite your friends</h2>
          <p>Share this table’s menu so everyone can add their own dishes.</p>
        </div>
        <div className="md-invitees">
          {bill.rows.slice(0, 2).map((d) => (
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
        Share table link
      </Action>
    </section>
  );
}
