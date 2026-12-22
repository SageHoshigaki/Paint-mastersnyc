import {collection} from './collection.js'
import photos from './photos.js'
import React,{useState,useRef} from 'react'
import {ArrowRight,ArrowLeft,ArrowUpRight,X} from 'lucide-react'
import {motion} from 'framer-motion'

const {office,boutique,estate,lobby,olive,clay,coast,painter}=photos
export const pages={
 home:['Home'],
 residential:['Residential',estate,'Residential','painting.','From salt-weathered porch rails to the cabinets you open every morning.'],
 commercial:['Commercial',office,'Commercial','painting.','Offices, hotels and shops across New York. We plan each phase around the people who use the space.'],
 finishes:['Finishes',collection[14][0],'Walls &','woodwork.','Plaster repair, wallpaper, cabinet refinishing and wood care across Nassau and Suffolk counties.'],
 gallery:['Gallery',boutique,'The color','gallery.','Explore finishes for your space. These AI-generated concepts illustrate color and sheen in different settings.'],
 process:['Our Process',painter,'Our','process.','A room-by-room plan, from the first walkthrough to the last touch-up.'],
 estimate:['Free estimate'],
 contact:['Contact',coast,'Start a','project.','Tell us about the space, your timeline and the finish you have in mind.']
}
export const looks=[
 ...collection,
 [olive,'Living rooms',0,'Olive paneling','A low sheen softens the light that falls across paneled walls. Carry the same color onto the crown molding for a quieter transition at the ceiling.'],
 [office,'Offices',3,'Olive gray boardroom','A muted gray-green balances warm wood and cool daylight. We map out meeting rooms and shared corridors separately so teams can keep working.'],
 [coast,'Coastal exteriors',1,'Slate siding','White trim brings the window proportions into focus against deep slate siding. We check exposed sills and shaded sections for peeling paint before choosing a primer.'],
 [lobby,'Hotels',3,'Deep teal lobby','Deep teal frames brass and stone. A washable finish helps front-desk walls stand up to luggage and frequent cleaning. We plan entrances and guest routes with your team.'],
 [clay,'Kitchen cabinets',2,'Terracotta kitchen','An earthy red gives even a small kitchen warmth. We test the color beside the countertop, then choose a hard-wearing satin finish for doors and drawer fronts.'],
 [boutique,'Retail spaces',3,'Blush boutique','Soft pink brings out the curves of an arched display. We check samples under the store lighting and schedule fitting rooms and sales areas around opening hours.'],
 [estate,'Estate trim',1,'Cedar and ivory','Ivory window casings pick up the warm tones in natural shingles. Test whites outdoors on both the sunny and shaded sides of the house.']
]
export function Banner({page}){
 const [label,image,title,last,desc]=pages[page]
 return <section className={"banner page-"+page}>
 <img src={image} alt=""/>
 <div className="intro">
 <a href="#/home" className="tag">Home &nbsp; / &nbsp; {label}</a>
 <h1>{title} <em>{last}</em></h1><p>{desc}</p>
 </div></section>
}
