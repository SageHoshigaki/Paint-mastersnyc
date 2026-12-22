import React,{useState} from 'react'
import {ArrowRight,ArrowLeft,ArrowUpRight,Check,House,Building2,KeyRound,X,Phone,Copy} from 'lucide-react'
import {motion} from 'framer-motion'
import {collection as c} from './collection'
import {specialties,email} from './Local'

const types=['Residential','Commercial','Property management']
const icons=[House,Building2,KeyRound]
const steps=['Project','Scope','Visit','Review']
const questions={
 'Interior Painting':['How many rooms?','1 room','2–4 rooms','5+ rooms'],
 'Exterior Painting':['Which exterior surfaces?','Siding','Trim & doors','Full exterior'],
 'Cabinet Refinishing':['How many cabinet doors?','1–10 doors','11–25 doors','26+ doors'],
 'Commercial Painting':['What kind of space?','Office','Shop','Hospitality','Other'],
 'Property management':['How many units?','1 unit','2–5 units','6+ units'],
 'Wallpaper installation & removal':['What needs doing?','Remove','Install','Both'],
 'Wood staining & polyurethane':['Which woodwork?','Stairs','Doors','Trim','Other'],
 'Plaster repair':['How much damage?','Small cracks','Large patches','Full walls'],
 'Drywall installation & repair':['What needs doing?','Repair','Install','Both'],
 'Skim coating':['Which surfaces?','Walls','Ceilings','Both'],
 'Specialty finish inquiry':['What interests you?','Limewash','Venetian plaster','Other'],
 'Not sure yet':['What would help?','Choosing color','Assessing damage','Planning a repaint']
}
const projectType=s=>s==='Property management'?types[2]:s==='Commercial Painting'?types[1]:types[0]
export function startRequest(old,s,idea){
 if(!s||s==='Not sure yet')return old
 return {...old,mixed:false,property:projectType(s),jobs:[s],idea,step:0}
}
function Choice({values,current,onChange}){
 return <div className="options">{values.map(v=><button key={v} type="button" aria-pressed={current===v} onClick={()=>onChange(v)}>{v}</button>)}</div>
}
export function Estimate({data,setData,saved,toggle,services}){
 const [copied,setCopied]=useState(false)
 const {property='Residential',jobs=[],step=0,idea='',answers={},timing='Flexible',period='Flexible'}=data
 const update=extra=>setData(old=>({...old,...extra}))
 const move=step=>{update({step});window.scrollTo({top:0,behavior:'instant'});setCopied(false)}
 const now=new Date(),today=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10)
 const available=property?[...(property===types[2]?[types[2]]:[]),...(property!==types[0]?[services[3][1]]:[]),...services.slice(0,3).map(x=>x[1]),...specialties.map(x=>x[0]),'Not sure yet']:[]
 const input=(name,label,type='text',props={})=><label>{label}<input value={data[name]||''} type={type} name={name} onChange={e=>update({[name]:e.target.value})} {...props}/></label>
 const photo=jobs.includes('Cabinet Refinishing')?10:jobs.includes('Exterior Painting')?0:property===types[2]?19:property===types[1]?1:4
 const summary=[
 ['Project',[property,...jobs.map(j=>j+' — '+(answers[j]||'To discuss')),idea,...saved.filter(x=>x[3]!==idea).map(x=>x[3])]],
 ['Scope',[[data.town,data.zip].filter(Boolean).join(', '),timing,data.notes]],
 ['Visit',[data.name,data.email,data.phone,[data.day||'Any date',period].join(' · ')]]
 ]
 const body='Hi Mike,\nI’d like a free estimate. Please confirm a walkthrough time.\n\n'+summary.map(([title,lines])=>title+'\n'+lines.filter(Boolean).join('\n')).join('\n\n')
 return <section className="requestPage page-estimate">
 <aside><motion.img key={photo} initial={{opacity:.6}} animate={{opacity:1}} src={c[photo][0]} alt=""/>
 <div><div className="tag">PaintMastersNY · Long Island</div><h1>Free <em>estimate.</em></h1>{step===0?<p>Tell Mike about the work and suggest a time for a walkthrough.</p>:<p>{property} · {jobs.length} {jobs.length===1?'service':'services'}{data.zip?' · '+data.zip:''}</p>}<a href="tel:+15163181551"><Phone size={17}/> (516) 318-1551</a></div></aside>
 <form key={step} onSubmit={e=>{e.preventDefault();if(step<3&&(step||jobs.length))move(step+1)}}>
 <div className="progress">{steps.map((s,i)=><button key={s} type="button" disabled={i>=step} onClick={()=>move(i)} aria-current={i===step?'step':undefined}>{i<step?'✓':'0'+(i+1)} {s}</button>)}</div>
 {step===0&&<>
 <h2>What are we <em>painting?</em></h2>
 {data.mixed&&!property&&<p className="mixed">Your references include homes and businesses. Choose the property you want painted first. We’ll keep all your saved looks below.</p>}
 <div className="types">{types.map((t,i)=>{const Icon=icons[i];return <button key={t} type="button" aria-pressed={property===t} onClick={()=>{if(t!==property)update({property:t,jobs:i===2?[t]:i?[services[3][1]]:[],idea:'',answers:{}})}}><Icon size={24}/>{t}</button>})}</div>
 {property&&<strong>Choose one or more services</strong>}
 <div className="options">{[...new Set(available)].map(j=><button key={j} type="button" aria-pressed={jobs.includes(j)} onClick={()=>{
 const next=jobs.includes(j)?jobs.filter(x=>x!==j):j==='Not sure yet'?[j]:[...jobs.filter(x=>x!=='Not sure yet'),j]
 update({jobs:next,idea:next.includes(jobs[0])?idea:''})
 }}>{jobs.includes(j)&&<Check size={15}/>}{j}</button>)}</div>
 {idea&&<p className="refline">Selected · {idea}<button type="button" aria-label="Remove selection" onClick={()=>update({idea:''})}><X size={17}/></button></p>}
 {!!saved.length&&<><strong>Included inspiration</strong><div className="refphotos">{saved.map(item=><button key={item[3]} type="button" onClick={()=>toggle(item)} aria-label={'Remove '+item[3]}><img src={item[0]} alt={item[3]}/><X size={16}/></button>)}</div></>}
 </>}
 {step===1&&<>
 <h2>Tell us about <em>the space.</em></h2>
 <div className="formpair">{input('town','Town','text',{autoComplete:'address-level2'})}{input('zip','ZIP code','text',{required:true,pattern:'[0-9]{5}',inputMode:'numeric',title:'Enter a five-digit ZIP code',autoComplete:'postal-code'})}</div>
 {jobs.map(j=>{const [q,...opts]=questions[j];return <div key={j}><strong>{j} · {q}</strong><Choice values={[...opts,'Unsure']} current={answers[j]} onChange={v=>update({answers:{...answers,[j]:v}})}/></div>})}
 <strong>When do you need the work done?</strong><Choice values={['As soon as possible','Within a month','1–3 months','Flexible']} current={timing} onChange={timing=>update({timing})}/>
 <label>{property===types[2]?'Move-in dates and property locations':property===types[1]?'Access hours and areas that must stay open':'Details, repairs or colors'}<textarea maxLength={500} rows={3} name="notes" value={data.notes||''} onChange={e=>update({notes:e.target.value})}/></label>
 </>}
 {step===2&&<>
 <h2>Plan your <em>walkthrough.</em></h2>
 {input('name','Full name','text',{required:true,autoComplete:'name',pattern:'.*\\S.*'})}
 {input('email','Email','email',{required:true,autoComplete:'email'})}
 {input('phone','Phone (optional)','tel',{autoComplete:'tel'})}
 {input('day','Preferred visit date (optional)','date',{min:today})}
 <Choice values={['Morning','Afternoon','Flexible']} current={period} onChange={period=>update({period})}/>
 <p>Mike will confirm availability after you send your request.</p>
 </>}
 {step===3&&<>
 <h2>Review your <em>request.</em></h2>
 {summary.map(([title,lines],i)=><div key={title} className="review"><strong>{title}</strong><button type="button" onClick={()=>move(i)}>Edit</button><p>{lines.filter(Boolean).join('\n')}</p></div>)}
 <p>Send the draft to {email} in your email app. You can attach photos there. Your visit is pending confirmation.</p>
 <div className="formActions"><a className="cta" href={'mailto:'+email+'?subject=Walkthrough%20request&body='+encodeURIComponent(body)}>Open email app <ArrowUpRight/></a>
 <button type="button" onClick={async()=>{try{await navigator.clipboard.writeText(body);setCopied(true)}catch{setCopied('manual')}}}><Copy size={16}/>{copied===true?'Copied':'Copy request'}</button></div>
 {copied==='manual'&&<textarea readOnly autoFocus onFocus={e=>e.target.select()} value={body}/>}
 </>}
 {step<3&&<div className="formActions">{step>0&&<button type="button" onClick={()=>move(step-1)}><ArrowLeft size={17}/>Back</button>}<button className="cta" disabled={!jobs.length}>{['Continue to scope','Choose visit time','Review request'][step]}<ArrowRight size={19}/></button></div>}
 </form></section>
}
