export default function Portrait({ playful = false }) {
  return <svg className={`portrait-svg ${playful ? 'portrait-playful' : ''}`} viewBox="0 0 560 620" role="img" aria-label="Abstract geometric portrait placeholder, ready to personalise for Om">
    <title>Geometric portrait of an internet human</title>
    <defs><clipPath id="headClip"><path d="M125 208C128 102 224 51 320 72c90 19 140 98 130 198l-22 128-72 71-142-7-76-80z"/></clipPath><pattern id="portraitLines" width="13" height="13" patternUnits="userSpaceOnUse"><path d="M0 13L13 0" stroke="#292824" strokeOpacity=".18" strokeWidth="2"/></pattern></defs>
    <path fill="#426C58" d="M14 495h527v120H14z"/><path fill="#AD4738" d="M0 506l178-92 155 2 227 115v89H0z"/>
    <path fill="#EBAA40" d="M125 208C128 102 224 51 320 72c90 19 140 98 130 198l-22 128-72 71-142-7-76-80z"/>
    <g clipPath="url(#headClip)"><path fill="#292824" d="M113 69h349v164l-85-56-86 9-93-32-84 70z"/><path fill="url(#portraitLines)" d="M108 205h350v259H108z" opacity=".55"/><path fill="#F2E8D5" d="M258 180h22v290h-22z" opacity=".12"/></g>
    <path className="assemble-piece" fill="#292824" d="M110 139l93-79 135-19 107 63 25 85-99-43-77-31-99 27-75 66z"/>
    <path className="assemble-piece" fill="#F2E8D5" d="M159 260h109v69H159z"/><path className="assemble-piece" fill="#F2E8D5" d="M329 258h111v72H329z"/><path fill="#292824" d="M205 279h35v41h-35zM355 278h34v43h-34z"/><path fill="#292824" d="M266 270h59v14h-59z"/>
    <path className="assemble-piece" fill="#AD4738" d="M291 294l-25 85h51z"/><path fill="none" stroke="#292824" strokeWidth="9" strokeLinecap="square" d={playful ? 'M244 404q50 42 112-5' : 'M253 405h83'}/>
    <path fill="#F2E8D5" d="M167 455l85 43 110-4 76-41 63 79H92z"/><path fill="#292824" d="M252 498l37 63 70-68z"/><circle cx="492" cy="190" r="28" fill="#AD4738" className="portrait-orbit"/><path fill="#F2E8D5" d="M32 27h87v13H32zM32 46h49v7H32z"/><path fill="none" stroke="#F2E8D5" strokeWidth="2" d="M35 250h55M62 224v55M469 396h53M496 370v52"/>
  </svg>;
}
