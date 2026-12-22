const images = import.meta.glob('./assets/collection/*.webp', { eager: true, import: 'default' })

const entries = [
 ['villa','Coastal homes',1,'White clapboard villa','Black shutters pick out each window against bright white siding. Check white samples in full sun as well as under the portico.'],
 ['restaurant','Restaurants',3,'Burgundy dining room','Deep red wraps the dining room in warmth. A little more sheen on the lower panels catches the light from the sconces.'],
 ['foyer','Staircases',0,'Ivory staircase','Pale balusters keep the stairwell light while a dark handrail traces the curve of the stairs.'],
 ['spa','Spas',3,'Sage spa reception','Soft sage and warm oak work well together. Try a textured finish on a sample board to see how the marks change in side light.'],
 ['roller','Bedrooms',0,'Sky blue in progress','Compare a dried sample next to white trim. A soft blue can feel cooler beside a bright window than it does in the shade.'],
 ['cafe','Cafés',3,'Indigo coffee bar','A dark counter anchors a light room. On fluted panels, a satin finish catches the ridges without making the whole surface shine.'],
 ['pool','Pool houses',1,'Mint pool house','Pale green doors carry the garden palette onto the building. Try the color beside the water to see how reflected light affects it.'],
 ['retail','Retail spaces',3,'Forest green in progress','A dark green wall provides contrast for merchandise. Check coverage from both ends of the space under the store lighting.'],
 ['library','Libraries',2,'Plum built-ins','Painting the shelving and walls one deep shade brings the books forward. A subtle change of sheen outlines the woodwork.'],
 ['art','Art galleries',3,'Gallery white','Compare several whites under the exhibition lighting. A matte wall keeps reflections from competing with the artwork.'],
 ['kitchen','Kitchen cabinets',2,'Butter yellow cabinetry','Soft yellow warms a kitchen without losing its brightness. Check a painted door against the stone countertop and backsplash.'],
 ['suite','Hotels',3,'Midnight suite','A paneled navy wall frames the bed. Review a swatch under bedside lamps as well as in daylight.'],
 ['ceiling','Bedrooms',0,'Powder blue ceiling','A pale blue overhead draws attention to the ceiling boards. Keep the walls white for a softer edge where the two meet.'],
 ['fitness','Fitness studios',3,'Terracotta studio','Warm clay tones offset the metal equipment. A washable finish is a practical choice near mats and reformers.'],
 ['door','Front doors',1,'Red door by hand','A glossy red finish makes the entry stand out. Fine sanding between coats helps keep reflections smooth across the panels.'],
 ['salon','Salons',3,'Dusty rose salon','Muted pink softens the edges around mirrors. Evaluate a sample from the client’s chair under the actual task lighting.'],
 ['modern','Beach houses',1,'Black timber beach house','A dark finish emphasizes the vertical siding and silhouettes the roofline against the dunes. Keep the wood grain visible with a suitable exterior stain.'],
 ['clinic','Clinics',3,'Eucalyptus reception','Soft green millwork gives a waiting area a quiet focal point. Match the finish to the cleaning routine at the front desk.'],
 ['bath','Bathrooms',0,'Blue-gray bath','Blue-gray paneling brings the white tub into focus. Choose a finish suited to humidity around the bathing area.'],
 ['entrance','Building entrances',3,'Charcoal entrance','A deep charcoal entrance sets off brass hardware. Check the existing finish on the metalwork before selecting a primer.']
]

export const collection = entries.map(([file,...details])=>[images['./assets/collection/'+file+'.webp'],...details])
