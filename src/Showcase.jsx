import {Awards} from './Local'
import {collection} from './collection.js'
import photos from './photos.js'
import React,{useState} from 'react'
import {AnimatePresence,motion,useReducedMotion} from 'framer-motion'
import {ArrowDown,ArrowUpRight,Plus,Minus} from 'lucide-react'

const {office,boutique,estate,lobby,olive,clay,coast,painter}=photos
const hotels=[lobby,'Hotels',3,'Make an','entrance.','Give guests a striking first impression. We plan lobby, corridor and room painting around check-ins and occupied floors.']
const exteriorCopy='From porch rails to window trim, we prep weathered surfaces and choose finishes for the salt air and summer sun.'
const interior=[olive,'Interiors',0,'Come home','to color.','See samples on your own walls, then plan the work room by room so you can keep using the rest of your home.']
const collections={
 commercial:[hotels,[office,'Offices',3,'A fresh start','for Monday.','Refresh meeting rooms, corridors and shared spaces in phases. Tell us which rooms your team needs and when.'],[boutique,'Retail',3,'Set the scene','for your brand.','We check colors under your store lighting and plan work around displays, deliveries and opening day.']],
 residential:[interior,[coast,'Exteriors',1,'A welcome','worth keeping.',exteriorCopy],[clay,'Cabinets',2,'Keep the kitchen.','Change the color.','Give your cabinets a new finish without replacing the doors. We sample colors against your stone, flooring and hardware.']],
 home:[[estate,'Exteriors',1,'Long Island,','beautifully painted.','Interior and exterior painting, plaster repair and fine finishes for homes and businesses in Nassau and Suffolk counties.'],interior,[lobby,'Commercial',3,...hotels.slice(3)]]
}
const plans={
 commercial:[
 ['Work around opening hours','Tell us when your busiest shifts begin, which areas must stay open and when crews can use service elevators. We’ll map out one zone at a time.',collection[7][0]],
 ['Choose finishes for foot traffic','We check samples under your lighting and match the sheen to the surface. Think washable walls behind the front desk and tougher trim along luggage routes.',boutique],
 ['Reopen each area with a plan','We agree on drying time, cleanup and inspection for each area before starting the next. Your team knows when furniture and displays can move back.',lobby]],
 residential:[
 ['See the color in your light','Compare samples near a window and in the darkest corner. Check them in the evening alongside your flooring and furnishings before settling on a shade.',collection[4][0]],
 ['Protect the details','We cover floors and furniture, fill gaps, sand rough areas and prime exposed wood before cutting in around moldings and windows.',painter],
 ['Walk through every room','Together we check edges, cabinet fronts and trim. We note touch-ups and record the colors and finishes for future repairs.',clay]]
}
export function Showcase({page,quote,services,index,setIndex}){
 const items=collections[page], [img,label,type,title,last,copy]=items[index]
 const reduced=useReducedMotion()
 const next=page==='home'?'craft':page==='commercial'?'industries':'living'
 return <section className={'showcase page-'+page}>
 <AnimatePresence initial={false}>
 <motion.img className="backdropPhoto" src={img} alt={label+' painting inspiration'} key={img} initial={{opacity:0,scale:1.05}} animate={{opacity:1,scale:1}} exit={{opacity:0}} transition={{duration:reduced?0:.8}}/>
 </AnimatePresence>
 <div className="stage">
 <div className="tag">{page==='home'?'Residential & Commercial':page+' painting'} &nbsp; / &nbsp; NY</div>
 <motion.div key={label} aria-live="polite" initial={{y:reduced?0:14}} animate={{y:0}} transition={{duration:.5}}>
 <h1>{title}<br/><em>{last}</em></h1>
 <p>{copy}</p></motion.div>
 <div className="actions"><button className="cta" onClick={()=>page==='home'&&!index?quote():quote(services[type][1],label)}>Get a free estimate <ArrowUpRight size={21}/></button>
 <button className="more" onClick={()=>document.querySelector(page==='home'?'#craft':'.'+next).scrollIntoView()}>{page==='home'?'See our craft':'Explore services'} <ArrowDown size={17}/></button></div>
 </div>
 {page==='home'?<Awards/>:<div className="filmstrip">
 {items.map(([photo,name],i)=><button key={name} aria-pressed={i===index} onClick={()=>setIndex(i)}>
 <img src={photo} alt=""/><span><small>0{i+1}</small>{name}</span><ArrowUpRight/></button>)}
 </div>}
 </section>
}
export function Plan({page,quote}){
 const [open,setOpen]=useState(0)
 const rows=plans[page]
 return <>
 <section id="plan">
 <div className="planCopy"><div className="tag">How it works</div>
 <h2>{page==='commercial'?'Your business,':'Your home,'}<br/><em>your schedule.</em></h2>
 {rows.map(([title,desc],i)=><div className="step" key={title}><button aria-expanded={open===i} onClick={()=>setOpen(i===open?-1:i)}><small>0{i+1}</small>{title}{i===open?<Minus/>:<Plus/>}</button>
 {i===open&&<motion.p initial={{opacity:.5}} animate={{opacity:1}}>{desc}</motion.p>}</div>)}
 <button className="link" onClick={()=>quote()}>Request a walkthrough <ArrowUpRight/></button></div>
 <div className="planArt"><motion.img key={open} src={rows[Math.max(0,open)][2]} alt={rows[Math.max(0,open)][0]} initial={{opacity:.6}} animate={{opacity:1}}/></div>
 </section>
 <section className="nextLook"><img src={page==='commercial'?collection[3][0]:collection[0][0]} alt=""/><div className="tag">Color & finish inspiration</div><h2>Find your <em>palette.</em></h2>
 <a href="#/gallery" className="cta">Explore the gallery <ArrowUpRight/></a></section></>
}
