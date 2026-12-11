import React from 'react';
import AndroidHome from '../home/AndroidHome.jsx';
import {BadgeCheck, Bike, CreditCard, ShoppingBag, ReceiptText} from 'lucide-react';
import {artBank as a,food,money} from '../../fixtures/staged.js';
import {Chips,Header,Img,ItemRow,MapPin,Nav,Primary,Rating,SearchBox,Section,VenueCard} from '../../components/ui.jsx';
const categories=[['Biryani','biryani'],['Burgers','burger'],['Pizza','pizza'],['Dosa','dosa']];
export default function Food({id,jump}){
  if(id==='food-home') return <AndroidHome jump={jump}/>;
  if(id==='food-menu'||id==='food-added') return <>
    <Header title={food.name} back="food-home" jump={jump}/>
    <div className="phone-content">
      <div className="menu-top"><h2>{food.name}</h2><div><Rating>{food.rating}</Rating><strong>{food.eta}</strong></div><p>Biryani, North Indian · {food.area}</p><div className="menu-promo">Free delivery on selected orders</div></div>
      <SearchBox>Search in menu</SearchBox>
      <Section title="Recommended"><div className="dish"><div><i/><strong>Hyderabadi Chicken Biryani</strong><p>{money(food.price)}</p><small>Fragrant rice, slow-cooked chicken and raita.</small></div><div className="dish-visual"><Img url={a.biryani}/><button onClick={()=>jump('food-added')}>{id==='food-added'?'✓ Added':'ADD +'}</button></div></div>
      <div className="dish secondary"><div><i/><strong>Paneer Rice Bowl</strong><p>₹229</p></div><Img url={a.bowl}/></div></Section>
    </div>
    {id==='food-added'?<div className="phone-footer cart-sticky"><Primary onClick={()=>jump('food-cart')}>1 item added · View cart</Primary></div>:null}
  </>;
  if(id==='food-cart') return <>
    <Header title="Your cart" sub={food.name} back="food-added" jump={jump}/>
    <div className="phone-content cart-content">
      <Section><ItemRow I={MapPin} title="Deliver to Home" sub="Kondapur, Hyderabad"/><ItemRow I={Bike} title={'Delivery in '+food.eta} sub="Delivery estimate for this demo"/></Section>
      <Section title="Your order"><ItemRow I={ShoppingBag} title="Hyderabadi Chicken Biryani" sub="Quantity: 1" aside={money(food.price)}/></Section>
      <Section title="Bill details"><div className="bill-line"><span>Item total</span><b>{money(food.price)}</b></div><div className="bill-line"><span>Packaging and taxes</span><b>{money(food.fees)}</b></div><div className="bill-line"><span>Delivery fee</span><b>{money(food.delivery)}</b></div><div className="bill-line bill-total"><span>To pay</span><b>{money(food.total)}</b></div></Section>
    </div><div className="phone-footer"><Primary onClick={()=>jump('food-checkout')}>Continue to checkout · {money(food.total)}</Primary></div>
  </>;
  return <>
    <Header title="Checkout" back="food-cart" jump={jump}/>
    <div className="phone-content cart-content">
      <div className="success-hero"><BadgeCheck size={46}/><h2>Ready to place order</h2><p>Delivery checkout preview</p></div>
      <Section><ItemRow I={ShoppingBag} title={food.name} sub="1 item • Delivery to Kondapur"/><ItemRow I={CreditCard} title="Payment not collected" sub="No order was placed" aside={money(food.total)}/></Section>
      <div className="stage-note"><ReceiptText size={18}/> Scripted checkout with sample data</div>
    </div><div className="phone-footer"><Primary onClick={()=>jump('dine-home')}>Explore Dineout</Primary></div>
  </>;
}
