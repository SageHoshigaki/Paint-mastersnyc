import React,{useState,useRef} from 'react'
import {ArrowLeft,ArrowRight,ArrowUpRight,Heart,X,Expand,Columns2} from 'lucide-react'
import {motion} from 'framer-motion'
import {looks} from './Pages'

const colors=['f1ecdf','65282a','e4d8bf','9a9a73','aac1d1','223750','9eae9a','263f32','462a3a','efe9e1','efdc9f','1e3347','bed3e1','b36645','9b3026','ad7978','292925','869478','586e80','343332','595633','747362','354653','173637','974b32','d4ac91','d7c8aa']
const sequence=[6,1,8,16,10,15,2,11,14,20,9,5,18,3,7,25,0,12,21,4,17,23,19,24,13,22,26]
const display=sequence.map(i=>looks[i])
function Swatch({item}){return <i style={{background:'#'+colors[looks.indexOf(item)]}}/>}
export function Gallery({quote,services,saved,toggle}){
 const [filter,setFilter]=useState('All'),[index,select]=useState(0),[compare,setCompare]=useState(false)
 const dialog=useRef()
 const items=display.filter(item=>filter==='All'||(filter==='Painters'?[4,7,14].includes(looks.indexOf(item)):filter==='Saved'?saved.includes(item):(item[2]===3?'Commercial':'Residential')===filter))
 const active=items[index]||items[0]||display[0]
 const [img,name,type,title,desc]=active
 const move=n=>{select((items.indexOf(active)+n+items.length)%items.length);if(dialog.current.open)dialog.current.scrollTop=0}
 function show(i){select(i);setCompare(false);dialog.current.showModal()}
 function heart(item,mini=false){
  const on=saved.includes(item),full=!on&&saved.length===4
  return <button type="button" className={mini?'heart':'saveLook'} aria-pressed={on} aria-label={(on?'Remove ':'Save ')+item[3]} disabled={full} title={full?'Remove a saved look first':undefined} onClick={()=>{
   if(filter==='Saved'&&saved.length===1){dialog.current.close();setFilter('All');select(0)}
   toggle(item)
  }}><Heart size={19} fill={on?'currentColor':'none'}/>{!mini&&(on?'Saved':full?'4 saved · limit reached':'Save look')}</button>
 }
 function shortlist(){setCompare(true);dialog.current.showModal()}
 function request(list){
  dialog.current.close()
  const jobs=[...new Set(list.map(x=>services[x[2]][1]))]
  quote(jobs[0],list.map(x=>x[3]).join(', '),jobs)
 }
 return <div className="page-gallery">
 <section className="cover">
 <div className="coverText">
 <div className="tag">Color gallery &nbsp; / &nbsp; {String(items.indexOf(active)+1).padStart(2,'0')} of {items.length}</div>
 <motion.div key={title} initial={{opacity:1}} animate={{opacity:1}}>
 <h1>{title.split(' ')[0]}<br/><em>{title.slice(title.indexOf(' ')+1)}</em></h1>
 <p>{desc}</p></motion.div>
 <div className="coverActions">{heart(active)}<button className="link" onClick={()=>request([active])}>Get this look <ArrowUpRight size={17}/></button></div>
 <div className="pager"><button aria-label="Previous look" onClick={()=>move(-1)}><ArrowLeft/></button>
 <button aria-label="Next look" onClick={()=>move(1)}><ArrowRight/></button>
 <button className="browse" onClick={()=>document.getElementById('browse').scrollIntoView()}>Browse collection ↓</button></div>
 </div>
 <button className="coverPhoto" aria-label="Expand featured image" onClick={()=>show(items.indexOf(active))}>
 <motion.img src={img} alt={title} key={title} initial={{opacity:1,scale:1.035}} animate={{opacity:1,scale:1}} transition={{duration:.65}}/>
 <span className="sample"><Swatch item={active}/>{name}</span><Expand/></button>
 </section>
 <section id="browse" className="collection blockpad">
 <div className="collectionHead"><div><div className="tag">AI-generated inspiration</div><h2>Find your <em>finish.</em></h2></div>
 <p>Save up to four looks to compare side by side. Include your favorites when you ask for an estimate.</p></div>
 <div className="filters">{['All','Residential','Commercial','Painters','Saved'].map(f=><button key={f} aria-pressed={filter===f} disabled={f==='Saved'&&!saved.length} onClick={()=>{select(0);setFilter(f)}}>{f}{f==='Saved'?' ('+saved.length+')':''}</button>)}</div>
 <div className="mosaic">{items.map((item,i)=><article key={item[3]}>
 <button className="look" onClick={()=>show(i)}><span><img loading="lazy" src={item[0]} alt={item[3]}/><Expand/></span>
 <strong><Swatch item={item}/>{item[3]}</strong><small>{services[item[2]][1]}</small></button>{heart(item,true)}
 </article>)}</div>
 </section>
 {!!saved.length&&<div className="savedBar"><div>{saved.map(x=><img src={x[0]} alt="" key={x[3]}/>)}</div><button onClick={shortlist}><Columns2 size={18}/>Compare ({saved.length})</button><button onClick={()=>request(saved)}>Estimate <ArrowUpRight size={17}/></button></div>}
 <dialog ref={dialog} className="lightbox" aria-label={compare?'Compare saved looks':'Finish details'} onKeyDown={e=>{if(compare)return;if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)}}>
 <button aria-label="Close" className="dismiss" onClick={()=>dialog.current.close()}><X/></button>
 {compare?<div className="compare">
 <h2>Saved <em>looks.</em></h2>
 <div>{saved.map(item=><article key={item[3]}><img src={item[0]} alt={item[3]}/><h3><Swatch item={item}/>{item[3]}</h3><p>{item[4]}</p><button className="link" onClick={()=>{if(saved.length===1){dialog.current.close();setFilter('All');select(0)}toggle(item)}}>Remove <X size={16}/></button></article>)}</div>
 <button className="cta" onClick={()=>request(saved)}>Include in estimate <ArrowUpRight/></button>
 </div>:<div className="lightbody">
 <img src={img} alt={title}/><div><div className="tag">{name}</div><h3>{title}</h3><p>{desc}</p>
 <div className="pager"><button aria-label="Previous concept" onClick={()=>move(-1)}><ArrowLeft/></button>{items.indexOf(active)+1} / {items.length}<button aria-label="Next concept" onClick={()=>move(1)}><ArrowRight/></button></div>
 {heart(active)}<button className="link" onClick={()=>request([active])}>Request a similar finish <ArrowUpRight/></button>
 </div></div>}
 </dialog></div>
}
