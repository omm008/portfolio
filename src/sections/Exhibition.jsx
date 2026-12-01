import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '../data/projects';
import ProjectArtwork from '../components/ProjectArtwork';
gsap.registerPlugin(ScrollTrigger);
export default function Exhibition(){
  const section=useRef(null), track=useRef(null), trigger=useRef(null); const [active,setActive]=useState(0);
  useEffect(()=>{
    const mm=gsap.matchMedia();
    mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)',()=>{
      const el=section.current, row=track.current;
      const distance=()=>Math.max(0,row.scrollWidth - window.innerWidth + 72);
      const tween=gsap.to(row,{x:()=>-distance(),ease:'none',scrollTrigger:{trigger:el,start:'top top',end:()=>`+=${distance()}`,pin:true,scrub:1,anticipatePin:1,invalidateOnRefresh:true,onUpdate:self=>setActive(Math.min(projects.length-1,Math.round(self.progress*(projects.length-1))))}});
      trigger.current=tween.scrollTrigger;
      const refresh=()=>ScrollTrigger.refresh(); window.addEventListener('load',refresh); document.fonts?.ready.then(refresh);
      return ()=>{window.removeEventListener('load',refresh);trigger.current=null;};
    }); return ()=>mm.revert();
  },[]);
  const scrollTo=(index)=>{
    const target=Math.max(0,Math.min(projects.length-1,index));
    if(trigger.current){ const st=trigger.current; const pos=st.start+(st.end-st.start)*target/(projects.length-1); window.scrollTo({top:pos,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}); }
    else document.getElementById(`project-${target}`)?.scrollIntoView({behavior:'smooth',block:'center'});
    setActive(target);
  };
  const onFocus=(index)=>{ if(trigger.current&&Math.abs(index-active)>0) scrollTo(index); };
  return <section id="work" className="exhibition" ref={section} aria-labelledby="work-heading">
    <div className="exhibition-head"><div><p className="eyebrow">02 / THE EVIDENCE · SELECTED WORKS 01–06</p><h2 id="work-heading">Evidence that I<br/><em>actually</em> do things.</h2></div><div className="exhibition-controls" aria-label="Exhibition controls"><div className="exhibition-count"><strong>{String(active+1).padStart(2,'0')}</strong><span> / 06</span></div><div className="progress-track"><span style={{width:`${((active+1)/projects.length)*100}%`}}/></div><div className="control-buttons"><button onClick={()=>scrollTo(active-1)} disabled={active===0} aria-label="Previous project">←</button><button onClick={()=>scrollTo(active+1)} disabled={active===projects.length-1} aria-label="Next project">→</button></div></div></div>
    <div className="project-track" ref={track}>{projects.map((p,i)=><article id={`project-${i}`} className={`project-panel panel-${p.tone}`} key={p.id} onFocusCapture={()=>onFocus(i)} aria-label={`${p.number} ${p.title}`}>
      <div className="panel-heading"><span className="panel-number">{p.number} / 06</span><span>{p.category}</span></div>
      <div className="panel-body"><div className="panel-image"><ProjectArtwork project={p}/></div><div className="panel-info"><div className="panel-info-top"><span className="eyebrow">{p.classification}</span><h3>{p.title}</h3><p className="project-headline">{p.headline}</p><p className="project-story">{p.story}</p></div><div className="panel-info-bottom"><dl><div><dt>ROLE</dt><dd>{p.role}</dd></div>{p.tech.length>0&&<div><dt>TOOLS</dt><dd>{p.tech.join(' · ')}</dd></div>}</dl><a href={p.url} target="_blank" rel="noopener noreferrer" className="project-link" aria-label={`Visit ${p.title} website, opens in a new tab`}>Visit the website <span aria-hidden="true">↗</span></a></div></div></div>
    </article>)}</div><p className="mobile-gallery-note">06 PROJECTS / ONE SCROLL AT A TIME</p>
  </section>;
}
