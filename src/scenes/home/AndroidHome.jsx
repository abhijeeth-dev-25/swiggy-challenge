import React,{useRef,useState} from 'react';
import {BadgePercent,Bolt,ChefHat,ChevronRight,ConciergeBell,Grid2X2,Heart,MapPin,Menu,Mic,PartyPopper,RotateCcw,Search,ShoppingBag,Star,Tag,TicketPercent,Utensils,Wallet} from 'lucide-react';
import {artBank as a,food,venue} from '../../fixtures/staged.js';
import {Img,VenueCard} from '../../components/ui.jsx';

const modes=[['Food','🍔','food-home'],['Instamart','🛒',null],['Dineout','🥘','dine-home'],['Scenes','🪩',null]];
const shortcuts=[['All',Grid2X2],['99 Store',null],['Offers',Tag],['Bolt',Bolt],['Gourmet',ChefHat],['Under ₹249',ConciergeBell]];
const deals=[['Non-Veg Feast','', 'biryani'],['Unlocks For 10 Mins','90%',''],['Unbeatable Deals','80%',''],['Party Under ₹499','','burger']];
const restaurants=[
  [food.name,food.rating,'20–25 mins','70% OFF','UPTO ₹140','biryani'],
  ['SKMR Biryani House','3.5','25–30 mins','60% OFF','UPTO ₹120','biryani'],
  ['Lucky’s Restaurant','3.8','25–30 mins','ITEMS','AT ₹139','bowl'],
  ['The Pizza Table','4.2','25–35 mins','50% OFF','UPTO ₹100','pizza']
];
const moods=[['Near Me','📍'],['Nightlife & Drinks','🥃'],['Five Star Dining','🍽️'],['Top Buffets','🥘'],['Rooftop','🌇']];
function Top({dine,jump}) {
 return <>
   <div className="ah-address"><div><strong>Home <ChevronRight size={14}/></strong><small>Shapur Nagar, Hyderabad…</small></div><span className="ah-one">FREE<span>one</span></span><span className="ah-account"><b>◕</b><Menu size={13}/></span></div>
   <nav className="ah-modes" aria-label="Swiggy services">{modes.map(([name,icon,id],i)=><button type="button" key={name} disabled={!id} aria-current={dine?i===2:i===0} onClick={()=>id&&jump(id)}><span className="ah-mode-icon">{i===2?<ConciergeBell size={30} strokeWidth={2.2}/>:icon}</span>{i===1&&<small>8 Mins</small>}<span>{name}</span></button>)}</nav>
 </>;
}
function Footer({dine,home,jump}){
 const items=dine?[['Dineout',ConciergeBell],['Store',ShoppingBag],['Deal vouchers',TicketPercent],['Scenes',PartyPopper],['My corner',Heart],['Punjab Grill',null]]:[['Food',ConciergeBell],['Bolt',Bolt],['99 store',null],['EatRight',Heart],['Reorder',RotateCcw]];
 return <nav className="ah-footer" aria-label={dine?'Dineout tabs':'Food tabs'}>{items.map(([name,Icon],i)=><button type="button" aria-current={i===0?'page':undefined} disabled={i!==0} key={name} onClick={()=>home.current?.scrollTo({top:0,behavior:'smooth'})}>{Icon?<Icon size={17} strokeWidth={1.8}/>:<b>{dine?'PG':'99'}</b>}<span>{name}</span></button>)}</nav>;
}
export default function AndroidHome({dine=false,jump}){
 const home=useRef(null);
 const [veg,setVeg]=useState(false);
 return <div className={'android-home '+(dine?'ah-dine':'ah-food')}>
   <div className="phone-content ah-scroll" ref={home}>
     <Top dine={dine} jump={jump}/>
     {dine ? <>
       <div className="ah-search-row"><div className="ah-search"><Search size={16}/><span>Search for malls &amp; landmarks</span></div><div className="ah-rewards"><Wallet size={14}/>₹0</div></div>
       <div className="ah-hscroll ah-dine-heroes">
         <article className="ah-dine-promo"><Img url={a.coffee||a.cafe} className="ah-promo-photo" focal="center 44%"/><div className="ah-promo-copy"><em>Fri-Yay</em><small>COFFEE WEEKEND</small><strong>Flat 25% Off</strong><span>+10% cashback, exclusive for you!</span><i>Pay via Dineout</i></div></article>
         <article className="ah-dine-promo ah-second"><Img url={a.bowl} className="ah-promo-photo"/><div className="ah-promo-copy"><strong>Explore dining</strong><span>Discover nearby restaurants</span></div></article>
       </div>
       <div className="ah-dots" aria-hidden="true"><b/><i/><i/><i/><i/></div>
       <h3 className="ah-title">What's your mood today?</h3>
       <div className="ah-hscroll ah-moods">{moods.map(([name,icon])=><button type="button" key={name} onClick={()=>home.current.querySelector('.ah-venue-section')?.scrollIntoView({behavior:'smooth',block:'start'})}><span>{name}</span><i>{icon}</i></button>)}</div>
       <div className="ah-venue-section"><h3 className="ah-title">Great places near you</h3><VenueCard name={venue.name} sub={venue.cuisine+' · '+venue.cost} detail={venue.area} img={a.cafe} rating={venue.rating} offer="Flat 20% off on pre-booking" onClick={()=>jump('dine-details')}/></div>
     </> : <>
       <div className="ah-food-purple">
         <div className="ah-search-row"><div className="ah-search"><Search size={16}/><span>Try 'Something spicy'</span><Mic className="ah-mic" size={16}/></div><button type="button" className="ah-veg" aria-pressed={veg} onClick={()=>setVeg(x=>!x)}>VEG<i><b/></i></button></div>
         <div className="ah-hscroll ah-shortcuts" aria-label="Food categories">{shortcuts.map(([name,Icon],i)=><div key={name} className={i===0?'active':''}>{Icon?<Icon size={16}/>:<b>99</b>}<span>{name}</span></div>)}</div>
         <div className="ah-fomo" aria-label="FOMO Deals"><span>🔥</span><strong>FOMO DEALS</strong><span>🔥</span></div>
         <div className="ah-hscroll ah-deals">{deals.map(([name,pct,img])=><div key={name}><strong>{name}</strong>{img?<Img url={a[img]}/>:<span>{pct}<small>OFF</small></span>}</div>)}</div>
         <div className="ah-delivery">FREE DELIVERY WITH <b>one</b> ABOVE <s>₹99</s> <b>₹49</b></div>
       </div>
       <div className="ah-reorder"><span>REORDER</span><b>FOOD IN 15 MINS</b></div>
       <div className="ah-hscroll ah-restaurants">{(veg?[restaurants[3]]:restaurants).map(([name,rating,eta,title,sub,img],i)=><button type="button" className="venue-card ah-restaurant" key={name} onClick={()=>jump('food-menu')}><Img url={a[img]} className="ah-restaurant-photo" focal={i%2?'center 30%':'center'}/><span className="ah-restaurant-overlay"><i>one</i><Heart size={14}/><strong>{title}<small>{sub}</small></strong></span><strong className="ah-restaurant-name">{name}</strong><span className="ah-restaurant-meta"><Star size={10} fill="currentColor"/>{rating} • {eta}</span><small className="ah-cuisine">{i===3?'Pizza':'Biryani'}</small></button>)}</div>
       <div className="ah-food-more"><h3 className="ah-title">What’s on your mind?</h3><div className="categories">{[['Biryani','biryani'],['Burgers','burger'],['Pizza','pizza'],['Dosa','dosa']].map(([label,key])=><div key={key}><Img url={a[key]}/><span>{label}</span></div>)}</div></div>
     </>}
   </div>
   <Footer dine={dine} home={home} jump={jump}/>
 </div>;
}
