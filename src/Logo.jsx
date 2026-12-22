import React,{useId} from 'react'
import card from './assets/paint-masters-card.png'

// Display the original front badge without the card background or contact panel.
export function Logo(){
 const clip = useId().replace(/[^a-zA-Z0-9_-]/g,'')+'badge'
 return <a href="#/home" className="logo" aria-label="Paint Masters home" onClick={()=>window.scrollTo(0,0)}>
  <svg viewBox="25 33 552 370" role="img" aria-label="Paint Masters · 516-318-1551">
   <defs><clipPath id={clip}>
    <path d="M30 344V248L49 229H102L108 211Q104 188 119 169L130 158L126 145L128 132Q111 119 112 105Q104 91 117 81L120 78Q108 54 133 42Q156 31 170 51Q186 39 201 62Q209 76 195 77L187 77L190 90L187 96Q208 118 183 134L181 146Q198 138 220 132L220 123L222 118L214 96L220 91L225 95L227 88L234 90L235 85L251 79L258 89L265 85L266 116L267 121Q327 110 408 125L430 112L434 116L439 113L431 104L389 112L380 106L377 110L364 90L368 85L387 101L389 107L432 100L441 114L436 122L432 135Q531 166 531 229H572V344H467C406 417 198 417 132 344Z"/>
   </clipPath></defs>
   <image href={card} width="1215" height="904" clipPath={'url(#'+clip+')'}/>
  </svg>
 </a>
}
