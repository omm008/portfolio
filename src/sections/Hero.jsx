import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Portrait from '../components/Portrait';
export default function Hero() {
  const root = useRef(null); const [playful,setPlayful] = useState(false); const [secret,setSecret] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem('om-arrived') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx=gsap.context(()=>{gsap.timeline({defaults:{ease:'power3.out'},onComplete:()=>sessionStorage.setItem('om-arrived','1')})
      .from('.hero-grid-line',{scaleX:0,transformOrigin:'left',duration:.35,stagger:.06})
      .from('.hero-kicker',{opacity:0,y:12,duration:.32},.18)
      .from('.hero-portrait',{clipPath:'inset(100% 0 0 0)',y:40,duration:.75},.28)
      .from('.assemble-piece',{opacity:0,x:(i)=>i%2?45:-45,rotate:(i)=>i%2?9:-9,transformOrigin:'center',duration:.55,stagger:.08},.48)
      .from('.hero-title span',{opacity:0,y:80,rotate:2,duration:.8,stagger:.12},.48)
      .from('.hero-meta, .hero-entry, .hero-availability',{opacity:0,y:25,duration:.55,stagger:.1},.9);
    },root);
    return ()=>ctx.revert();
  },[]);
  return <section id="human" className="hero section-dark" ref={root} aria-labelledby="hero-heading">
    <div className="hero-grid-line line-one"/><div className="hero-grid-line line-two"/>
    <div className="hero-top hero-kicker"><span>OM VISHWAKARMA</span><span>INDEPENDENT CREATIVE EXHIBITION / 2026</span><span>FIG. 00 — HUMAN UNDER CONSTRUCTION</span></div>
    <div className="hero-main">
      <div className="hero-statement"><p className="eyebrow hero-kicker">DIGITAL EXPERIENCE DESIGNER / INTERNET HUMAN</p><h1 id="hero-heading" className="hero-title"><span>A curious</span><span><em>human</em> with</span><span>an internet</span><span>connection<span className="period">.</span></span></h1><p className="hero-desc hero-meta">Making things look good, move unnecessarily well, and hopefully make someone stop scrolling.</p></div>
      <div className="hero-art hero-portrait"><div className="art-index">OBJECT STATUS: CURIOUS</div><div className="portrait-wrap" onMouseEnter={()=>setPlayful(true)} onMouseLeave={()=>setPlayful(false)}><Portrait playful={playful}/></div><button className="odd-shape" onClick={()=>setSecret(s=>!s)} aria-label="Investigate suspicious geometric shape" title="Suspicious shape"/><div className="art-caption">GEOMETRIC SELF-PORTRAIT / PLACEHOLDER STUDY 01</div>{secret&&<div className="art-secret" role="status">YOU WERE NOT SUPPOSED TO FIND THAT.</div>}</div>
    </div>
    <div className="hero-bottom"><a className="hero-entry" href="#work"><span>01 / SELECTED WORK</span><strong>Explore the evidence.</strong><span className="entry-mark" aria-hidden="true">↘</span></a><div className="hero-availability"><span className="availability-dot"/><span>AVAILABLE FOR INTERESTING COLLABORATIONS</span></div><div className="scroll-note">SCROLL. I WORKED HARD ON THIS.</div></div>
  </section>;
}
