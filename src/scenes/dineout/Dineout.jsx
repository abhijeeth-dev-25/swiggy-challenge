import React from 'react';
import {BadgeCheck, CalendarDays, Clock3, Heart, MapPin, TicketPercent, UserRound, WalletCards} from 'lucide-react';
import {artBank as a,venue as v,money} from '../../fixtures/staged.js';
import {Chips,Header,Img,ItemRow,Nav,Primary,Rating,SearchBox,Section,VenueCard} from '../../components/ui.jsx';
export default function Dineout({id,jump}){
  if(id==='dine-home') return <>
    <Header title="Kondapur" sub="Hyderabad, Telangana"/>
    <div className="phone-content dine-home">
      <SearchBox>Search for restaurants or cuisines</SearchBox>
      <div className="dine-banner"><Img url={a.dining} focal="center 65%"/><div><small>DINEOUT</small><strong>Good times<br/>are on the menu.</strong><span>Find your next table</span></div></div>
      <Chips items={['Near me','Table booking','Buffets','Rooftop']}/>
      <Section title="Great places near you"><VenueCard name={v.name} sub={v.cuisine+' · '+v.cost} detail={v.area+' · '+v.distance} img={a.cafe} rating={v.rating} offer="Flat 20% off on pre-booking" onClick={()=>jump('dine-details')}/></Section>
    </div><Nav dine jump={jump}/>
  </>;
  if(id==='dine-details') return <>
    <Header title="Restaurant details" back="dine-home" jump={jump}/>
    <div className="phone-content">
      <Img url={a.cafe} alt="Restaurant interior" className="detail-img"/>
      <Section><div className="venue-name"><h2>{v.name}</h2><Rating>{v.rating}</Rating></div><p>{v.cuisine} · {v.cost}</p><p>{v.area} · {v.distance}</p></Section>
      <div className="dine-offer"><TicketPercent size={22}/><div><strong>Flat 20% off on pre-booking</strong><small>Select an eligible slot to see the offer.</small></div></div>
      <Section><ItemRow I={MapPin} title={v.area} sub="Table booking available"/><ItemRow I={Heart} title="Menu and photos" sub="Browse the venue before booking"/></Section>
    </div><div className="phone-footer split-footer"><button onClick={()=>jump('dine-bill')}>Pay bill</button><Primary onClick={()=>jump('dine-booking')}>Book a table</Primary></div>
  </>;
  if(id==='dine-booking') return <>
    <Header title="Book a table" sub={v.name} back="dine-details" jump={jump}/>
    <div className="phone-content booking-content">
      <Section title="Select date"><div className="slot-grid"><b>Fri<br/>11 Dec</b><b className="active">Sat<br/>12 Dec</b><b>Sun<br/>13 Dec</b></div></Section>
      <Section title="Number of guests"><div className="slot-grid guests"><b>1</b><b className="active">2</b><b>3</b><b>4</b></div></Section>
      <Section title="Pick a dinner slot"><div className="slot-grid"><b>7:00 PM</b><b className="active">{v.slot}</b><b>8:00 PM</b></div></Section>
      <div className="dine-offer"><TicketPercent size={22}/><div><strong>20% off on this slot</strong><small>Offer selected for this demo.</small></div></div>
    </div><div className="phone-footer"><Primary onClick={()=>jump('dine-confirmed')}>Confirm reservation</Primary></div>
  </>;
  if(id==='dine-confirmed') return <>
    <Header title="Booking details" back="dine-booking" jump={jump}/>
    <div className="phone-content">
      <div className="success-hero dine-success"><BadgeCheck size={46}/><h2>Reservation preview</h2><p>No table was reserved.</p></div>
      <Section title={v.name}><ItemRow I={CalendarDays} title="Saturday, 12 December" sub={v.area}/><ItemRow I={Clock3} title={v.slot} sub="Dinner slot"/><ItemRow I={UserRound} title="2 guests" sub="Sample table booking"/></Section>
    </div><div className="phone-footer"><Primary onClick={()=>jump('dine-bill')}>After dinner · Pay bill</Primary></div>
  </>;
  return <>
    <Header title="Pay dining bill" sub={v.name} back="dine-confirmed" jump={jump}/>
    <div className="phone-content">
      <div className="after-dinner">LATER · AFTER DINNER</div>
      <Section title="Enter bill amount"><div className="amount-preview">{money(v.bill)}<small>Sample bill</small></div></Section>
      <div className="dine-offer"><TicketPercent size={22}/><div><strong>Booking discount applied</strong><small>Sample restaurant offer · 20% off</small></div></div>
      <Section title="Payment summary"><div className="bill-line"><span>Restaurant bill</span><b>{money(v.bill)}</b></div><div className="bill-line savings"><span>Offer savings</span><b>−{money(v.savings)}</b></div><div className="bill-line bill-total"><span>Preview total</span><b>{money(v.total)}</b></div></Section>
      <div className="stage-note"><WalletCards size={18}/> Payment is disabled in this demo.</div>
    </div><div className="phone-footer"><Primary onClick={()=>jump('food-home')}>End demo · Replay</Primary></div>
  </>;
}
