import { useEffect, useState } from 'react';
const chapters = [['human','01','Human'],['work','02','Work'],['brain','03','Brain'],['play','04','Play'],['contact','05','Contact']];
export default function Navigation() {
  const [active, setActive] = useState('human');
  const [open, setOpen] = useState(false);
  const [logoCount, setLogoCount] = useState(0);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: '-20% 0px -35% 0px', threshold: [0, .1, .25, .5] });
    chapters.forEach(([id]) => { const el = document.getElementById(id); if(el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  const go = id => { setOpen(false); history.replaceState(null,'',`#${id}`); document.getElementById(id)?.scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'}); };
  return <>
    <a className="skip-link" href="#human">Skip to content</a>
    <nav className="rail" aria-label="Chapters">
      <button className="wordmark" aria-label="OM. Back to top" onClick={() => {setLogoCount(n => n+1);go('human');}} title="Back to top">OM<span>.</span></button>
      <div className="rail-links">{chapters.map(([id,num,label]) => <a key={id} href={`#${id}`} className={active===id?'active':''} aria-current={active===id?'location':undefined} onClick={e=>{e.preventDefault();go(id)}}><span>{num}</span><span className="rail-label">{label}</span></a>)}</div>
      <span className="rail-foot">SCROLL TO EXPLORE</span>
    </nav>
    <nav className="mobile-nav" aria-label="Mobile chapters"><button className="wordmark" aria-label="OM. Back to top" onClick={() => {setLogoCount(n=>n+1);go('human')}}>OM<span>.</span></button><button className="menu-toggle" aria-expanded={open} aria-controls="mobile-menu" onClick={()=>setOpen(o=>!o)}>{open?'Close':'Menu'} <span aria-hidden="true">{open?'×':'+'}</span></button>{open&&<div id="mobile-menu" className="mobile-menu">{chapters.map(([id,num,label])=><a key={id} href={`#${id}`} onClick={e=>{e.preventDefault();go(id)}}><small>{num}</small>{label}</a>)}</div>}</nav>
    {logoCount>=3 && <div className="logo-secret" role="status">OM. HAS ENTERED ITS MAIN CHARACTER ERA.</div>}
  </>;
}
