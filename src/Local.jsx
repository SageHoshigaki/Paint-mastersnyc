import React,{useState} from 'react'
import {Award,ArrowUpRight,Phone} from 'lucide-react'
import {collection} from './collection'

export const email='mrusso648@yahoo.com'
export const specialties=[
 ['Plaster repair','Cracked plaster or a damaged ceiling? Include a close-up and a wider photo so we can see how the repair meets the surrounding surface.'],
 ['Drywall installation & repair','From a small opening left by an electrician to a newly framed room, let us know what needs hanging, patching and finishing.'],
 ['Skim coating','A thin coat across the surface evens out shallow imperfections. It’s especially useful where light from a window falls across a long wall.'],
 ['Wallpaper installation & removal','Tell us whether you’re replacing an existing covering or starting with bare walls. Include a link to the paper so we can review the pattern repeat.'],
 ['Wood staining & polyurethane','For stairs, doors and wood trim, compare a stain sample on the actual wood before choosing the sheen of the protective coat.'],
 ['Cabinet Refinishing','Keep the kitchen layout and refresh the doors and drawer fronts. Send a photo and a count of the pieces you’d like refinished.'],
 ['Specialty finish inquiry','Curious about Venetian plaster or limewash? Share a reference image and the surface you have in mind so Mike can confirm availability and suitability.']
]
export function Awards(){
 return <section className="awards">
 <div><Award size={40}/><span>Best of Long Island</span></div>
 <a href="https://www.bestoflongisland.com/best-house-painter-long-island/" target="_blank" rel="noreferrer">Best House Painter <ArrowUpRight size={17}/><small>2024 · 2025 · 2026</small></a>
 <a href="https://www.bestoflongisland.com/best-plaster-repair-long-island/" target="_blank" rel="noreferrer">Best Plaster Repair <ArrowUpRight size={17}/><small>2023 · 2024</small></a>
 </section>
}
export function Direct(){
 return <div className="direct">
 <a href="tel:+15163181551"><Phone size={17}/>(516) 318-1551</a>
 <a href={'mailto:'+email}>{email}</a>
 <a href="https://www.instagram.com/paint_masters_ny/" target="_blank" rel="noreferrer">@paint_masters_ny <ArrowUpRight size={16}/></a>
 </div>
}
export function Finishes({quote}){
 const [selected,setSelected]=useState(0)
 const ids=[2,9,12,11,14,10,3]
 const feature=collection[ids[selected]]
 return <>
 <section className="features blockpad">
 <article><figure className="finishPhoto"><img src={feature[0]} alt={feature[3]}/><figcaption>{feature[3]} · Finish inspiration</figcaption></figure>
 <div><div className="tag">Walls, ceilings & woodwork</div><h2>Choose your <em>finish.</em></h2>
 {specialties.map(([name,copy],i)=><details key={name} name="finish" onToggle={e=>{if(e.currentTarget.open)setSelected(i)}}><summary>{name}<ArrowUpRight size={18}/></summary><p>{copy}</p><button className="link mb-6" onClick={()=>quote(name)}>Request an estimate <ArrowUpRight size={18}/></button></details>)}
 </div></article></section>
 <section className="kitchen"><img src={collection[8][0]} alt="Plum built-in shelving"/><div><div className="tag">Built-ins & cabinetry</div><h2>One color,<br/><em>two sheens.</em></h2><p>Consider a matte wall beside satin shelving in the same shade. The shelves catch the light while the wall recedes. Ask to see both finishes together in your room.</p><button className="cta" onClick={()=>quote('Cabinet Refinishing','Built-in shelving and surrounding walls')}>Discuss my built-ins <ArrowUpRight/></button></div></section>
 <Awards/></>
}
