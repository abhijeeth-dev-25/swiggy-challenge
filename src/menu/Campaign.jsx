import React from 'react';
import { Photo } from './elements.jsx';

// The service tabs use small, local illustrations so the text stays selectable
// and no application screenshots are required for the repository build.
export function ServiceArt({ name }) {
  return (
    <span aria-hidden="true" className={'service-art art-' + name}>
      {name === 'Food' && (
        <>
          <i />
          <i />
          <i />
        </>
      )}
      {name === 'Instamart' && (
        <>
          <i />
          <i />
          <i />
          <strong>10 mins</strong>
        </>
      )}
      {name === 'Dineout' && (
        <>
          <i />
          <i />
          <i />
        </>
      )}
      {name === 'Scenes' && <i />}
    </span>
  );
}
export function Festival() {
  return (
    <span className="festival-art">
      <span className="campaign-heading">
        <b>
          DECEM<em>BASH</em>
        </b>
        <span>
          <Photo name="burger" />
          <Photo name="pizza" />
        </span>
      </span>
      <span className="sale-tiles">
        {['Up to 60% off', 'Party under ₹1499', 'Min. ₹150 off', 'Sweet treats'].map((v, i) => (
          <span key={v}>
            <b>{v}</b>
            <Photo name={['burger', 'pizza', 'bowl', 'coffee'][i]} />
          </span>
        ))}
      </span>
      <span className="one-deal">
        FREE DELIVERY WITH <b>one</b> ABOVE <b>₹49</b>
      </span>
    </span>
  );
}
export function GoldTicket() {
  return (
    <div className="ticket-art">
      <strong>EXCLUSIVE FOR YOU</strong>
      <div className="ticket-orbit" />
      <div className="ticket-print">
        <b>
          Extra
          <br />
          ₹250 OFF
        </b>
        ON YOUR DINING BILLS
      </div>
    </div>
  );
}
