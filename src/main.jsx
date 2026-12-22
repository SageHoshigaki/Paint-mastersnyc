import photos from './photos.js'
import {Estimate,startRequest} from './Estimate'
import {HomeDetails,Doorways,Commercial,Residential,Craft,Photo} from './Stories'
import {Gallery} from './Gallery'
import {pages,Banner} from './Pages.jsx'
import {Showcase,Plan} from './Showcase.jsx'
import React,{useState,useLayoutEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {motion,MotionConfig,useReducedMotion} from 'framer-motion'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {ArrowUpRight,ArrowDown,ArrowRight,Menu,X,Plus,ArrowUp} from 'lucide-react'
import '@fontsource-variable/dm-sans/wght.css'
import '@fontsource/instrument-serif/latin-italic.css'
import './style.css'
import './showcase.css'
import './design.css'

gsap.registerPlugin(ScrollTrigger)
const {painter,lobby,olive,coast,clay}=photos
import {Direct,Finishes} from './Local.jsx'

const services=[
  [olive,'Interior Painting','Olive Grove','#595633','Walls, ceilings, doors and trim. We patch small imperfections, sand rough edges and cut clean lines around every molding.'],
  [coast,'Exterior Painting','Atlantic Slate','#354653','From clapboard siding to porch railings, we clean, scrape and prime exposed surfaces before applying weather-resistant paint.'],
  [clay,'Cabinet Refinishing','Fired Clay','#974b32','We label and remove doors, degrease the woodwork and sand between coats for a smooth finish that stands up to everyday use.'],
  [lobby,'Commercial Painting','Midnight Teal','#173637','Hotel lobbies, offices and retail spaces. We plan work around opening hours and select durable finishes for busy entrances and corridors.']
]
const questions=[
 ['Where do you work?','We serve Nassau and Suffolk counties, from Garden City and Great Neck to Huntington, Smithtown and the Hamptons. For New York City projects, send your ZIP code so we can confirm scheduling.'],
 ['What goes into an estimate?','Surface area, condition, access and the finish you choose all affect the price. Tell us which rooms or surfaces you have in mind and include any repairs you’ve noticed.'],
 ['Can you help me choose a color?','Yes. We can narrow down a palette and test samples on your walls so you can see how they change from morning to evening.'],
 ['How should I prepare my home?','Take down artwork and move small, fragile items out of the room. We’ll plan around larger furniture and cover the floors before we begin.'],
 ['How long will painting take?','A single room may take a day or two. A full home or detailed cabinetry can take longer. We’ll walk through prep, drying time and access with you before setting a schedule.']
]
function Logo(){return <a href="#/home" className="logo flex items-center" aria-label="PaintMastersNY home">
<svg viewBox="0 0 48 40" width="46" fill="currentColor" aria-hidden="true"><path d="M1 35 11 6l11-4-10 29zm14 2L25 7l10-4-10 30zm13-2 9-27 10-4-9 27z"/></svg>PaintMasters<span>NY</span></a>}

function route(){
 const name=location.hash.slice(2)
 return Object.hasOwn(pages,name)?name:'home'
}
function App(){
 const [page,setPage]=useState(route)
 const [data,setData]=useState({})
 const [saved,setSaved]=useState([])
 function toggle(item){setSaved(old=>old.includes(item)?old.filter(x=>x!==item):old.length<4?[...old,item]:old)}
 useLayoutEffect(()=>{
  function change(){
   setMenu(false)

   setScene(0);setPage(route())
   window.scrollTo({top:0,behavior:'instant'})
  }
  window.addEventListener('hashchange',change)
  return ()=>window.removeEventListener('hashchange',change)
 },[])

 const [scene,setScene]=useState(0), [slide,setSlide]=useState(0), [menu,setMenu]=useState(false)
 const reduced=useReducedMotion()
 const [pinned,setPinned]=useState(false)
 useLayoutEffect(()=>{
  function pin(){setPinned(window.scrollY>100)}
  window.addEventListener('scroll',pin,{passive:true})
  return ()=>window.removeEventListener('scroll',pin)
 },[])
 function quote(value=page==='commercial'?'Commercial Painting':'',detail='',jobs){
  setData(old=>{
   if(!jobs)return startRequest(old,value,detail)
   if(jobs.length>1&&jobs.includes('Commercial Painting')){
    return {...old,jobs:[],property:'',idea:'',step:0,mixed:true}
   }
   return {...startRequest(old,value,detail),jobs,idea:saved.some(x=>x[3]===detail)||jobs.length>1?'':detail}
  })
  setMenu(false)
  location.hash='/estimate'
  window.scrollTo({top:0,behavior:'instant'})
 }
 useLayoutEffect(()=>{
   document.title=pages[page][0]+' | PaintMastersNY'
   window.scrollTo({top:0,behavior:'instant'})
   if(reduced)return
   const ctx=gsap.context(()=>{
     gsap.from('.intro > *',{y:14,stagger:.04,duration:.55,ease:'power3.out'})
     gsap.utils.toArray('.reveal').forEach(el=>gsap.from(el,{y:28,opacity:.8,duration:.85,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 94%',once:true}}))
   })
   return ()=>ctx.revert()
 },[reduced,page])
 const cta=<button className="cta" onClick={()=>quote()}>Get a Free Estimate <ArrowUpRight size={21}/></button>
 return <>
 <header className={"fixed top-0 flex items-center justify-between text-white "+(['estimate','gallery'].includes(page)?"solid instant":pinned||menu?"solid":"" )}>
 <Logo/>
 <nav className={menu?'open':''}>{Object.entries(pages).filter(([id])=>id!=='estimate').map(([id,[name]])=><a key={id} aria-current={page===id?'page':undefined} href={'#/'+id} onClick={()=>setMenu(false)}>{name}</a>)}</nav>
  {page==='estimate'?<a className="contact" href="tel:+15163181551">Call Mike <ArrowUpRight size={19}/></a>:<button className="contact" onClick={()=>quote()}>Free estimate <ArrowUpRight size={19}/></button>}
 <button className="hamburger" aria-label="Toggle menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
 </header>
 <main key={page}>
 {['home','commercial','residential'].includes(page)?<Showcase page={page} quote={quote} services={services} index={scene} setIndex={setScene}/>:!['gallery','estimate'].includes(page)&&<Banner page={page}/>}
 {page==='home'&&<>
 <section id="craft" className="relative isolate overflow-hidden">
 <img src={painter} alt="Painter brushing white trim on a shingle home" className="absolute inset-0 size-full object-cover -z-20"/>
 <div className="reveal">
 <div className="tag">The Hamptons</div>
 <h2>Trim painted<br/><em>by hand.</em></h2>
 <p>Where white trim meets weathered cedar, every edge shows. We sand the wood smooth, prime bare spots and brush the final coat by hand.</p>
 <a className="link" href="#/process">Explore our process <ArrowDown size={17}/></a>
 </div></section>
 <Doorways/>
 <HomeDetails quote={quote}/>
  <section id="inspiration" className="relative isolate text-white overflow-hidden">
 <motion.img key={slide} initial={{opacity:.3}} animate={{opacity:1}} transition={{duration:.6}} src={services[slide][0]} alt={services[slide][1]+' color concept'} className="absolute inset-0 size-full object-cover -z-20"/>
 <div className="tag">Color inspiration</div><h2><em>{services[slide][2]}</em></h2>
 <div className="flex gap-3">{services.map((s,i)=><button key={s[2]} aria-label={s[2]} aria-pressed={slide===i} className="swatch" style={{background:s[3]}} onClick={()=>setSlide(i)}/>)}</div>
 <div className="flex flex-wrap gap-6"><button className="link" onClick={()=>quote(services[slide][1],services[slide][2])}>Request this finish <ArrowUpRight/></button><a href="#/gallery" className="link">Explore the gallery <ArrowRight/></a></div>
 </section>
 </>}
 {page==='commercial'&&<Commercial quote={quote}/>}
 {page==='residential'&&<Residential quote={quote}/>}
 {['commercial','residential'].includes(page)&&<Plan {...{page,quote}}/>}
 {page==='finishes'&&<Finishes quote={quote}/>}
 {page==='commercial'&&<section className="property"><Photo id={19}/><div><div className="tag">Property management</div><h2>Planning a <em>turnover?</em></h2><p className="max-w-xl">For apartment turnovers, shared spaces and ongoing maintenance, include the number of units, the towns and your next move-in date.</p><button className="link" onClick={()=>quote('Property management','Unit count, locations and turnover dates: ')}>Request a property walkthrough <ArrowUpRight/></button></div></section>}
 {page==='gallery'&&<Gallery {...{services,quote,saved,toggle}}/>}
 {page==='contact'&&<section className="blockpad grid md:grid-cols-2 gap-10 bg-[#ebe8de]">
 <div><div className="tag">Nassau & Suffolk Counties</div><h2>Let’s talk <em>paint.</em></h2>
 <p className="max-w-md leading-relaxed">Include the rooms or surfaces, any visible wear and the dates that work for you. For commercial spaces, please mention access hours and any areas that need to stay open.</p>
 <p className="mt-6 max-w-md">Review your request here, then send it from your email app. You can attach photos there.</p>
 <p className="mt-6 font-semibold">Michael Russo · Owner</p><Direct/><p>Send photos by email or DM “PAINT” on Instagram with your town and project details.</p></div>
 <div className="contactPhoto"><Photo id={6}/><button className="cta" onClick={()=>quote()}>Start a free estimate <ArrowUpRight/></button></div></section>}
 {page==='process'&&<>
 <Craft quote={quote}/>
 <div className="checklist"><h3>Before the walkthrough</h3><p className="max-w-2xl leading-relaxed">Select each item as you get ready. We can work through any open questions together during the visit.</p>
 {['List rooms and surfaces to include','Photograph any peeling or damaged areas','Collect colors or gallery ideas','Note access hours and important dates'].map(text=><label key={text} className="check"><input type="checkbox"/>{text}</label>)}</div>
 </>}
 {['home','process'].includes(page)&&<section id="faq"  className="blockpad grid md:grid-cols-[2fr_3fr]"><h2>FAQ</h2><div>{questions.map(([q,a])=><details key={q}><summary>{q}<Plus className="shrink-0"/></summary><p>{a}</p></details>)}</div></section>}
 {page==='estimate'&&<Estimate {...{data,setData,saved,toggle,services}}/>}
 </main>
 <footer className="blockpad">{!['estimate','contact'].includes(page)&&<><h2>Ready for a <em>walkthrough?</em></h2><p className="mb-7 max-w-lg">Choose a preferred visit time. We’ll review the surfaces together and put the scope, price and timing in writing.</p>{cta}</>}
 <div className="mt-14"><div className="tag">Long Island · Nassau & Suffolk</div><Direct/></div>
 <div className="footlinks">{Object.entries(pages).map(([id,[name]])=><a key={id} href={'#/'+id} onClick={()=>window.scrollTo(0,0)}>{name}</a>)}</div>
 <div className="flex items-center justify-between border-t border-white/30 pt-7"><Logo/><button onClick={()=>window.scrollTo(0,0)} aria-label="Back to top" className="circle"><ArrowUp/></button></div></footer>

 </>
}
createRoot(document.getElementById('root')).render(<MotionConfig reducedMotion="user"><App/></MotionConfig>)
