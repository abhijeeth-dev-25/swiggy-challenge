import React,{useCallback,useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Play,Pause,RotateCcw,SkipBack,SkipForward,Smartphone,Clapperboard,ArrowUpRight} from 'lucide-react';
import Phone from './components/device/Phone.jsx';
import {atTime,duration,offsets,scenes,sceneTime} from './timeline/scenes.mjs';
import './style.css';
import "./scenes/home/home.css";
const fmt=ms=>'0:'+Math.floor(ms/1000).toString().padStart(2,'0');
const params=new URLSearchParams(location.search);
const recording=params.get('record')==='1';
const initial=Number(params.get('t')||0);
function App(){
  const [ms,setMs]=useState(Number.isFinite(initial)?Math.min(Math.max(initial,0),duration):0);
  const [playing,setPlaying]=useState(params.get('autoplay')==='1'&&!matchMedia('(prefers-reduced-motion: reduce)').matches);
  const current=useRef(ms); current.current=ms;
  useEffect(()=>{
    if(!playing)return;
    let id,base=performance.now()-current.current;
    function frame(t){const elapsed=Math.min(t-base,duration);setMs(elapsed);if(elapsed<duration)id=requestAnimationFrame(frame);else setPlaying(false);}
    id=requestAnimationFrame(frame);return ()=>cancelAnimationFrame(id);
  },[playing]);
  const jump=useCallback((id)=>{const i=typeof id==='number'?id:scenes.findIndex(s=>s.id===id);if(i>=0&&i<scenes.length){setPlaying(false);setMs(offsets[i]);}},[]);
  const index=atTime(ms),scene=scenes[index];
  const play=()=>{if(ms>=duration){current.current=0;setMs(0)}setPlaying(p=>!p)};
  const restart=()=>{setPlaying(false);setMs(0)};
  useEffect(()=>{window.demo={duration,seek(value){setPlaying(false);setMs(Math.max(0,Math.min(value,duration)))},play(){setPlaying(true)}};return ()=>{delete window.demo;}},[]);
  return <div className={'studio'+(recording?' record':'')}>
    <header className="studio-header"><div className="project-brand"><span><Smartphone size={19}/></span><div>TABLE STUDY<small>SWIGGY FOOD FOR THOUGHT 2.0</small></div></div><div className="private-label"><i/> PRIVATE REVIEW · SIMULATION</div></header>
    <main className="stage">
      <section className="story">
        <p className="eyebrow"><span/> PHASE 01 / CURRENT EXPERIENCE</p>
        <h1>One phone.<br/><em>Two journeys.</em></h1>
        <p className="intro">A scripted Android simulation of Swiggy Food and Dineout. No live orders, reservations, or payments.</p>
        <div className="flow-tabs" aria-label="Choose journey"><button className={scene.flow==='Food'?'active':''} onClick={()=>jump('food-home')}>01 <b>Food</b></button><button className={scene.flow==='Dineout'?'active':''} onClick={()=>jump('dine-home')}>02 <b>Dineout</b></button></div>
        <div className="story-current" key={scene.id}><span>SCENE {String(index+1).padStart(2,'0')} / 10</span><h2>{scene.title}</h2><p>{scene.line}</p></div>
      </section>
      <section className="device-stage"><div className="glow"/><Phone scene={scene} jump={jump} local={sceneTime(ms,index)} playing={playing||recording}/><p className="device-caption"><i/> SIMULATED · INDIA / HYDERABAD</p></section>
    </main>
    {!recording&&<footer className="controls">
      <button className="play" onClick={play} aria-label={playing?'Pause demo':'Play demo'}>{playing?<Pause size={19} fill="currentColor"/>:<Play size={19} fill="currentColor"/>}</button>
      <button className="plain" aria-label="Previous scene" onClick={()=>jump(Math.max(0,index-1))}><SkipBack size={16}/></button>
      <button className="plain" aria-label="Next scene" onClick={()=>jump(Math.min(scenes.length-1,index+1))}><SkipForward size={16}/></button>
      <button className="plain" aria-label="Restart" onClick={restart}><RotateCcw size={16}/></button>
      <span className="time">{fmt(ms)}</span><input className="scrub" aria-label="Scrub timeline" type="range" min="0" max={duration} step="1" value={ms} onChange={e=>{setPlaying(false);setMs(Number(e.target.value))}} style={{'--fill':(100*ms/duration)+'%'}}/><span className="time">{fmt(duration)}</span><span className="controls-tag"><Clapperboard size={15}/> REVIEW CUT <ArrowUpRight size={12}/></span>
    </footer>}
  </div>;
}
createRoot(document.getElementById('root')).render(<App/>);
