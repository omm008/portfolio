export default function ProjectArtwork({project}) {
  if(project.image) return <img className="authentic-project-image" src={project.image} alt={`${project.title} website screenshot`} loading="lazy"/>;
  return <div className={`project-art art-${project.tone}`} role="img" aria-label={`Original graphic preview placeholder for ${project.title}; not a screenshot of the website`}>
    <div className="art-topline"><span>OM. / SELECTED WORK</span><span>STUDY {project.number}</span></div>
    {project.tone==='cafe'&&<div className="cafe-graphic"><span className="cafe-arch"><span>bella<br/><i>sera</i></span></span><span className="cafe-sun"/><span className="cafe-line">A LONG, SLOW EVENING.</span></div>}
    {project.tone==='agency'&&<div className="agency-graphic"><span>WEB<br/>AUTOMY<span className="agency-dot">.</span></span><div className="agency-bars"><i/><i/><i/></div><small>IDEAS / BUILT / TOGETHER</small></div>}
    {project.tone==='arena'&&<div className="arena-graphic"><div className="arena-ring"><div className="arena-ring-inner">R<span>✦</span>A</div></div><strong>RAID<br/>ARENA</strong><small>ENTER THE UNKNOWN</small></div>}
    {project.tone==='stone'&&<div className="stone-graphic"><div className="stone-column"/><div className="stone-column second"/><strong>STONE<br/>ARCH</strong><span>FORM FOLLOWS CURIOSITY</span></div>}
    {project.tone==='gator'&&<div className="gator-graphic"><div className="gator-eye"/><div className="gator-snout"/><strong>LOOKING<br/>GOOD<br/><i>GATOR</i></strong><span>AN EXPERIMENT IN STYLE.</span></div>}
    {project.tone==='pizza'&&<div className="pizza-graphic"><div className="pizza-disc"><i/><i/><i/><i/><i/></div><strong>ONNI<br/>PIZZA</strong><small>SOMETHING GOOD IS COOKING.</small></div>}
    <div className="art-bottomline"><span>CONCEPTUAL PREVIEW ART / ACTUAL CAPTURE PENDING</span><span>© OM.</span></div>
  </div>;
}
