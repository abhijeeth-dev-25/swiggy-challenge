import React,{useLayoutEffect,useRef,useState} from 'react';
import {BatteryFull,ChevronLeft,Menu,Signal,Square,Wifi} from 'lucide-react';
import Food from '../../scenes/food/Food.jsx';
import Dineout from '../../scenes/dineout/Dineout.jsx';

export default function Phone({scene,jump,local,playing}){
  const panel=useRef(null), glass=useRef(null);
  const [target,setTarget]=useState(null);
  const selectors={'food-home':'.venue-card','food-menu':'.dish-visual button','food-added':'.phone-primary','food-cart':'.phone-primary','dine-home':'.venue-card','dine-details':'.phone-primary','dine-booking':'.phone-primary','dine-confirmed':'.phone-primary'};
  useLayoutEffect(()=>{
    if(!playing)return;
    const app=panel.current, viewport=glass.current, scroller=app?.querySelector('.phone-content');
    const button=app?.querySelector(selectors[scene.id]);
    if(!app||!viewport||!scroller||!button)return;
    if(scroller.contains(button)){
      const elapsed=Math.min(1,Math.max(0,(local-900)/(scene.duration-2200)));
      const eased=elapsed*elapsed*(3-2*elapsed);
      const reveal=Math.max(0,button.getBoundingClientRect().bottom-scroller.getBoundingClientRect().bottom+scroller.scrollTop+6);
      scroller.scrollTop=reveal*eased;
    }
    if(local>=scene.duration-1180&&local<=scene.duration-340){
      const b=button.getBoundingClientRect(),v=viewport.getBoundingClientRect();
      const next=[100*(b.left+b.width/2-v.left)/v.width,100*(b.top+b.height/2-v.top)/v.height];
      setTarget(prev=>prev&&Math.abs(prev[0]-next[0])<.15&&Math.abs(prev[1]-next[1])<.15?prev:next);
    }
  },[local,playing,scene]);
  const FoodFlow=scene.flow==='Food'?Food:Dineout;
  const homepage=scene.id==='food-home'||scene.id==='dine-home';
  const pulse=playing&&scene.gesture&&local>=scene.duration-1180&&local<=scene.duration-340;
  return <div className="phone-shell android-shell" aria-label="Simulated Android phone">
    <i className="edge edge-a"/><i className="edge edge-b"/><i className="edge edge-c"/>
    <div className="phone-glass" ref={glass}>
      <div className={'status android-status '+(homepage?(scene.flow==='Dineout'?'black':'purple'):'')} aria-hidden="true"><b>2:28 <span>◉</span></b><span className="status-icons"><Signal size={11}/><Wifi size={12}/><BatteryFull size={15}/></span></div>
      <div ref={panel} className="app-panel" data-scene={scene.id} key={scene.id}><FoodFlow id={scene.id} jump={jump}/></div>
      <div className={'safe-area android-system '+(scene.id==='dine-home'?'black':'')} aria-hidden="true"><Menu size={12}/><Square size={10}/><ChevronLeft size={13}/></div>
      {pulse&&<div key={scene.id+'tap'} className="tap-pulse" aria-hidden="true" style={{left:(target?.[0]??scene.gesture.x)+'%',top:(target?.[1]??scene.gesture.y)+'%'}}/>}
    </div>
  </div>;
}
