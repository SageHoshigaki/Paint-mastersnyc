import React,{useState} from 'react'
import {ArrowUpRight,ArrowRight} from 'lucide-react'
import {motion} from 'framer-motion'
import {collection as photos} from './collection'

export function Photo({id}){
 return <img src={photos[id][0]} alt={photos[id][3]+' inspiration'}/>
}
export function Doorways(){
 return <section className="doorways blockpad">
 <div className="tag">Our services</div><h2>Start with <em>your space.</em></h2>
 <div>{[[0,'Residential','From the front steps to the upstairs landing.'],[1,'Commercial','Restaurants, offices, retail and hospitality.'],[8,'Finishes','Plaster, wallpaper and painted millwork.']].map(([id,name,text])=><a href={'#/'+name.toLowerCase()} key={name}><Photo id={id}/><div><h3>{name}<ArrowUpRight/></h3><p>{text}</p></div></a>)}</div>
 </section>
}
const sectors=[
 [1,5,'Dining & cafés','Before the first table is set.','Bring a floor plan and your last seating time. We’ll separate the dining room, bar and entry into work areas and plan when tables can return.','Bar fronts','Dining room walls','Entry doors'],
 [11,19,'Hotels & buildings','One floor at a time.','Start with a sample room. Agree on wall colors, trim and a touch-up list before repeating the finish across suites, corridors and lobby spaces.','Guest suites','Shared hallways','Exterior doors'],
 [15,3,'Salons & spas','See color as your clients do.','Test finishes from the chair, under the same lighting clients see in the mirror. We plan around fixed equipment, sinks and treatment rooms.','Reception','Treatment rooms','Built-ins'],
 [17,13,'Clinics & studios','Make room for daily use.','Share your cleaning routine and busiest hours. We’ll work through the waiting room, private rooms and shared spaces with your team.','Check-in desk','Studios','High-traffic trim'],
 [9,7,'Shops & galleries','Let the display lead.','We check wall color beside the merchandise, review display hardware and plan patching around your next installation.','Display walls','Fitting rooms','Window surrounds']
]
export function Commercial({quote}){
 const [i,select]=useState(0)
 const [a,b,title,headline,body,...scope]=sectors[i]
 return <section className="industries blockpad">
 <div className="tag">Commercial painting</div><h2>Built around <em>your business.</em></h2>
 <div className="sectorTabs">{sectors.map((row,n)=><button key={n} aria-pressed={i===n} onClick={()=>select(n)}><Photo id={row[0]}/>{row[2]}</button>)}</div>
 <motion.article key={i} initial={{opacity:.55}} animate={{opacity:1}} className="sectorBody">
 <div className="duo"><Photo id={a}/><Photo id={b}/></div><div><div className="tag">0{i+1} / {title}</div><h3>{headline}</h3><p>{body}</p>
 <ul>{scope.map(x=><li key={x}>{x}</li>)}</ul>
 <button className="cta" onClick={()=>quote('Commercial Painting',title)}>Plan a walkthrough <ArrowUpRight/></button></div></motion.article>
 </section>
}
export function Residential({quote}){
 return <>
 <section className="living blockpad">
 <div className="tag">Inside the home</div><h2>More than <em>four walls.</em></h2>
 <div className="livingGrid">{[
 [12,'Bedrooms & ceilings','A wash of blue overhead changes the whole room. Compare a ceiling sample above the bed in the morning and again with the lamps on.','Interior Painting'],
 [2,'Stairs & railings','Keep the contrast between a dark rail and pale spindles. We plan access between floors while the finish dries.','Wood staining & polyurethane'],
 [18,'Baths & paneling','Take a close look at joints and trim before repainting. We’ll help select a finish for a room that sees daily steam.','Interior Painting']
 ].map(([id,title,copy,s])=><article key={id} className="reveal"><Photo id={id}/><h3>{title}</h3><p>{copy}</p><button className="link" onClick={()=>quote(s,title)}>Include in my estimate <ArrowUpRight size={17}/></button></article>)}</div>
 </section>
 <section className="kitchen"><Photo id={10}/><div><div className="tag">Cabinet refinishing</div><h2>Same kitchen.<br/><em>New light.</em></h2>
 <p>Keep the layout you love. We label the doors, clean the frames and test a sample next to your countertops. Count your doors and drawer fronts to get started.</p>
 <button className="cta" onClick={()=>quote('Cabinet Refinishing','Kitchen doors and drawer fronts')}>Plan my kitchen <ArrowUpRight/></button></div></section>
 <section className="coastal blockpad"><div className="tag">Exterior painting</div><h2>At home <em>on the coast.</em></h2>
 <div className="coastPair"><article><Photo id={16}/><h3>Wood siding</h3><p>Bring out the grain or go for solid coverage. We look at sun exposure and the existing coating before recommending paint or stain.</p></article>
 <article><Photo id={6}/><h3>Doors, shutters & pool houses</h3><p>We check lower rails and sills for peeling paint and test trim colors against the siding in daylight.</p><button className="link" onClick={()=>quote('Exterior Painting')}>Price my exterior <ArrowUpRight/></button></article></div>
 </section></>
}
export function Craft({quote}){
 return <section className="craftSteps blockpad">
 <div className="tag">On site</div><h2>From prep to <em>final coat.</em></h2>
 {[[2,'Walk the space','Point out repairs, the finishes you want to keep and the rooms you need open. We put the surfaces, materials and timing in writing.'],[4,'Protect & prepare','We cover floors, mask trim, fill damaged areas and prime bare patches. We check the sample in your light before painting the full wall.'],[14,'Brush, roll & inspect','We cut in the edges, apply the finish and allow drying time between coats. Walk the space with us to flag touch-ups before the furniture goes back.']].map(([id,title,desc],i)=><article key={id}><Photo id={id}/><div><div className="tag">Step 0{i+1}</div><h3>{title}</h3><p>{desc}</p>{i===2&&<button className="link" onClick={()=>quote()}>Request a walkthrough <ArrowRight/></button>}</div></article>)}
 </section>
}

const details=[
 [6,14,'Exterior Painting','Doors & trim','A front door','in color.','The right shade changes how a house greets you. We check the old finish, smooth the panels and brush around the hardware for a clean edge.','Discuss my exterior'],
 [10,2,'Cabinet Refinishing','Cabinets & millwork','Keep the grain','or go bold.','Compare a painted cabinet door with stained wood in the same light. We help you choose a finish that works with the floors and the stone you already have.','Discuss my cabinets'],
 [5,7,'Commercial Painting','Commercial spaces','Ready for','opening day.','From a fluted café counter to a full retail fit-out, we plan prep, coats and drying time around your opening hours.','Discuss my business']
]
export function HomeDetails({quote}){
 const [active,setActive]=useState(0)
 const [wide,detail,service,label,first,last,copy,action]=details[active]
 return <section className="homeDetails">
 <div className="detailCopy">
 <div className="tag">The finishing touches</div>
 <div aria-live="polite"><h2>{first}<br/><em>{last}</em></h2><p>{copy}</p></div>
 <button className="link" onClick={()=>quote(service,label)}>{action}<ArrowUpRight size={18}/></button>
 </div>
 <motion.div className="detailPair" key={label} initial={{opacity:.8}} animate={{opacity:1}}>
 <Photo id={wide}/><Photo id={detail}/>
 </motion.div>
 <div className="detailPicker">{details.map(([id,,,title],i)=><button key={title} aria-pressed={active===i} onClick={()=>setActive(i)}><Photo id={id}/><span>{title}</span></button>)}</div>
 </section>
}
