import balcony from '../assets/img/balcony.png'
import bedroom from '../assets/img/bedroom.png'
import diningHall from '../assets/img/dining_hall.png'
import home from '../assets/img/home.png'
import planningElevation from '../assets/img/interior/plan3.jpg'
import planningLayout from '../assets/img/interior/plan2.jpg'
import planningSketch from '../assets/img/interior/planing1.jpg'
import homeTwo from '../assets/img/home2.jpg'
import homeThree from '../assets/img/home3.jpg'
import livingRoom from '../assets/img/interior/1.jpg'

const projectImageModules = import.meta.glob('../assets/img/*/*.jpg', {
  eager: true,
  import: 'default',
})

const projectCatalog = [
  {
    assetDir: 'pes', name: 'PES University Campus', type: 'Institutional architecture', year: 2018,
    description: 'A vibrant campus that brings students, faculty, administrators, business, and research leaders together.',
    details: [
      'The new university campus is a vibrant hub of activity, bringing students, faculty, administration, business, and research leaders together to enrich the campus experience.',
      'The built and landscaped environment uses material quality and carefully shaped spaces to create a memorable place.',
      'Rooted in sustainable design, the master plan embraces innovation and technology while encouraging connection and interaction. High-performance strategies address carbon, energy, water, and waste to reduce the environmental footprint.',
    ],
  },
  {
    assetDir: 'courtyard', name: 'Courtyard House', type: 'Residential architecture', year: 2011, area: '6,000 sq ft', configuration: 'B+G+1',
    description: 'A private, open-to-sky garden courtyard brings daylight, air, and landscape into the heart of this Bengaluru home.',
    details: [
      'Designed for a couple who wanted landscape to be integral to daily life, the home also needed protection from the dust and noise of a busy Bengaluru residential street.',
      'A central garden courtyard offered a viable solution. Enclosed by the house and open to the sky, it is surrounded by rooms, a simple lawn, and a few carefully chosen trees. The courtyard creates privacy, a safe place for children, and an outdoor setting for family and guests while bringing air and light into the home.',
      'An oversized beam slopes inward across the courtyard, giving the composition a distinctive character. A restrained interior palette keeps the focus on the relationship between rooms and garden. In-situ concrete with bamboo formwork, locally sourced exposed brick, and a ventilated cavity help limit heat transfer.',
    ],
  },
  {
    assetDir: 'majeshwar_beach_house', name: 'Manjeshwar Beach House', type: 'Residential architecture', year: 2009, area: '2,500 sq ft', configuration: 'G+1', videoId: 'HeLdyTbnGms',
    description: 'A coastal retreat that pairs an intimate, light-filled courtyard with open views and sea breezes.',
    details: [
      'Set on a quiet beach among casuarina groves in Manjeshwar, 20 km from Mangalore, the house draws inspiration from the owners’ affection for Sri Lankan architecture.',
      'Rather than focusing only on the beach view, the design gives equal importance to a courtyard. A low, traditionally carved entrance door offers a first glimpse of the light-filled court, which opens toward the living space and the Arabian Sea.',
      'The sea brings openness and breeze, while the courtyard offers shelter and intimacy. A sequence of spaces, changing scales, textures, and light creates a calm setting for a weekend retreat.',
    ],
  },
  {
    assetDir: 'student_hub', name: 'SJBIT Student Hub', type: 'Institutional architecture', year: 2016,
    description: 'A shared campus hub reconnects the engineering and medical colleges through student-oriented spaces.',
    details: [
      'The project rejuvenates the campus by connecting the Engineering and Medical Colleges, which sit at different levels, and providing student-oriented services that support academic life.',
      'A continuous second-level circulation route spans the access road, connecting existing buildings while anticipating future campus needs. A new material palette establishes a shared architectural language and gives the campus an open, expressive face.',
    ],
  },
  {
    assetDir: 'cafe', name: 'Dirt Track Cafe', type: 'Hospitality', year: 2017,
    description: 'A relaxed meeting place for riders and visitors, shaped by concrete, timber, and glass.',
    details: [
      'The welcoming cafe brings bikers and other visitors together for varied experiences: a drink, a long meal on the terrace, or a quiet place to read while watching the action.',
      'Concrete, wood, and glass create a rustic, ranch-like character. The space below the cafe accommodates dirt-bike parking, instruction rooms, and washrooms.',
    ],
  },
  {
    assetDir: 'bgssp', name: 'BGSSAP', type: 'Educational architecture', year: 2018, videoId: 'zjOvklICUP0',
    description: 'A School of Architecture and Planning expansion organized around a sculptural stair and amphitheatre.',
    details: [
      'The School of Architecture is expressed as abstract sculptural forms with varied materials and textures, rising from a central grand staircase that also serves as an amphitheatre.',
      'Unification and continuity guided the design of the School of Architecture and Planning expansion. Movement between spaces creates changing spatial experiences, blurring the boundary between inside and outside.',
    ],
  },
  {
    assetDir: 'sjbit', name: 'SJBIT Institute', type: 'Institutional architecture', year: 2017,
    description: 'A campus institute that shifts from an open public base to a softly illuminated presence at night.',
    details: [
      'Linear bands of operable strip windows punctuate the dynamic facade. The ground floor opens to the public and includes a 250-seat seminar and meeting room for events.',
      'Office spaces and dean’s cabins occupy the first and second floors, supporting informal collaboration. Guest rooms and a dining area sit beneath a large skylight on the third floor. By day, the building belongs to its setting; at night, it becomes a glowing box.',
    ],
  },
  {
    assetDir: 'convention_center', name: 'Convention Centre', type: 'Civic and event architecture', year: 2018, videoId: 'E85L51L5SaQ',
    description: 'A multi-activity campus venue brings sport, events, and everyday community life under one roof.',
    details: [
      'The design gives a clear identity to a multi-activity hall on a corner site planned for future campus expansion, establishing an architectural language for later buildings.',
      'The facility includes an indoor sports area with a running track, gymnasium, canteen, workshop, and an 1,800-seat multipurpose hall. Separate entrances and staircases serve the different functions while maintaining visual connections.',
      'Beyond sports, the building supports education and serves as a social meeting point for the surrounding community.',
    ],
  },
  {
    assetDir: 'rajesh', name: 'Rajshekar Residence', type: 'Residential architecture', year: 2016,
    description: 'Interconnected volumes frame shared living spaces while giving public and private areas their own sense of place.',
    details: [
      'A free-plan concept links a series of volumes around the central living and dining spaces, responding to its urban context while clearly separating public and private functions.',
      'A vibrant material palette highlights selected elements. Rough stone and cobbled textures add depth, while extensive use of wood brings warmth to the interiors.',
    ],
  },
  {
    assetDir: 'show_flat', name: 'Show Flat', type: 'Residential interior', year: 2017,
    description: 'A thoughtfully composed show flat brings its finishes, furnishings, and everyday living spaces into focus.',
    details: ['The show flat presents a considered residential interior, using the arrangement of rooms, materials, and furnishings to help visitors imagine how the home can be lived in.'],
  },
  {
    assetDir: 'richmond', name: 'Richmond Circle Apartment', type: 'Residential interior', year: 2016,
    description: 'An apartment interior shaped to make city living feel calm, connected, and comfortable.',
    details: ['The Richmond Circle apartment balances the practical needs of urban living with a welcoming interior, bringing the everyday spaces of the home together through a clear, comfortable plan.'],
  },
  {
    assetDir: 'velencia', name: 'Villa Valencia', type: 'Residential architecture', year: 2017, location: 'Near Mangalore', videoId: 'anKJvK7wlmw',
    description: 'Open-plan living and cross-ventilation connect this semi-urban home to its garden and water features.',
    details: [
      'Set along a semi-urbanized strip near Mangalore, the house is planned to let space flow between the foyer, living room, and dining area.',
      'A large dining-room picture window looks across the lawn and linear water body toward a sculptural gazebo. Large sliding doors channel air from west to east, encouraging steady movement through the home.',
    ],
  },
  {
    assetDir: 'form', name: 'Farm House', type: 'Residential architecture', year: 2006,
    description: 'A double-level home gathers around an open courtyard, with tiled verandahs mediating between indoors and landscape.',
    details: [
      'The generous site made a double-level home and vernacular sloping tiled roofs a natural choice. Terracotta tiles help the house sit comfortably within its surroundings.',
      'The design centers on an open-to-sky courtyard, with rooms and a broad, wraparound tiled verandah along its edges. The verandah creates a gentle transition between interior and outdoors.',
      'Double-height spaces focus views inward, and subtle changes in level choreograph movement through the home toward a sculptural staircase.',
    ],
  },
  {
    assetDir: 'veena', name: 'Veena House', type: 'Residential architecture', year: 2012, location: 'Mangalore', area: '8,500 sq ft',
    description: 'Kerala vernacular details and contemporary planning meet in a home that opens naturally to its landscape.',
    details: [
      'The client welcomed a contemporary home but wanted a vernacular portico and verandah suited to the local climate. The design combines a traditional Kerala portico and Mangalore-tiled sloping roof with contemporary detailing elsewhere.',
      'A substantial stone wall and a changing rhythm of columns ease the transition from verandah through the interiors to the pool. The home is arranged across a one-acre site, with landscaping inspired by Bali and a close relationship between indoor and outdoor spaces.',
      'The pool takes advantage of prevailing winds for natural cooling. Environmentally friendly lawn pavers, a kitchen opening to a garden, and a separately accessed domestic area support practical, comfortable daily use.',
    ],
  },
  {
    assetDir: 'gen', name: 'Gen Works', type: 'Workplace interiors', year: 2014,
    description: 'A bright, welcoming workplace uses color to energize its teams and distinguish floors and functions.',
    details: [
      'The concept makes the workplace comfortable enough to feel like home while remaining bright and cheerful, helping employees feel energized and empowered.',
      'The company’s blue is paired with orange, purple, white, and green to create a lively interior. Additional color cues distinguish different floors and functions.',
    ],
  },
  {
    assetDir: 'pes_library', name: 'PES Library/Auditorium', type: 'Institutional architecture', year: 2014, area: '150,000 sq ft', configuration: 'G+3', videoId: 'tYob6AbqKgE',
    description: 'A transparent campus landmark brings a medical library, auditorium, reading rooms, and gathering spaces together.',
    details: [
      'PES sought a building with a strong presence on its 45-acre campus, near the existing hospital and medical college. The 120,000-square-foot building sits between the college and hospital, linked by glass bridges. Its extensive glazing makes interior functions visible and reflects the idea that knowledge should be shared.',
      'The two-floor, 40,000-square-foot medical library supports books and a wider range of information. Students can gather in intimate study clusters or in cantilevered reading rooms overlooking the campus and hills. Conference rooms support presentations; some reading rooms remain open around the clock and connect to a cafeteria.',
      'The 600-seat auditorium follows the natural land profile. Light wood paneling complements the blue and orange seating, while a central semi-covered gathering space with trees and informal seating leads to an open-air theatre.',
    ],
  },
  {
    assetDir: 'peace_school', name: 'Peace School', type: 'Educational architecture', year: 2012, area: '80,000 sq ft', configuration: '2B+G+2',
    description: 'A sloping site links the school, mosque, and entrance plaza through a sequence of connected learning spaces.',
    details: [
      'Peace School combines contemporary learning methods and creativity with a focus on spirituality. Its layout of school, mosque, and entrance plaza recalls the public squares of Fatehpur Sikri and Samarkand.',
      'The sloping site allows separate entrances to the administration, high school, and kindergarten blocks at different levels while keeping the buildings visually connected.',
      'A generous central atrium scales the spacious interiors associated with Islamic architecture to a child’s experience. A large staircase becomes an informal social space at the heart of the school.',
    ],
  },
  {
    assetDir: 'jlr', name: 'JLR Car Showroom', type: 'Commercial architecture', year: 2014, location: 'Kannur', area: '1,500 sq ft',
    description: 'A faceted showroom draws attention to the cars on display and welcomes visitors from the highway.',
    details: [
      'The Jaguar showroom on the Mangalore-Bangalore highway is designed to catch the attention of passersby and focus it on the cars inside.',
      'The faceted building tapers at both ends, engaging its surroundings. The facility includes a large showroom and an 18-bay workshop.',
    ],
  },
  {
    assetDir: 'laterite', name: 'Laterite House', type: 'Residential architecture', year: 2013,
    description: 'A cobbled entry, rich timber floors, and regional roof forms give this home a contemporary local character.',
    details: [
      'Entry is through a cobbled court into a living room where contemporary and antique furnishings sit simply against rich wooden flooring.',
      'The house draws on regional vernacular architecture: sloping Mangalore-tiled roofs with generous overhangs shape the roofline, while Kerala references continue through the interior details.',
    ],
  },
  {
    assetDir: 'oncology', name: 'Oncology Hospital', type: 'Healthcare architecture', year: 2008, area: '30,000 sq ft',
    description: 'Natural light, soothing colors, and residential warmth help make repeated treatment visits more reassuring.',
    details: [
      'The design responds to the rhythm of cancer treatment, which may bring patients to the hospital five days a week for several weeks. Natural light and soothing interior colors aim to reduce stress and create a calmer experience.',
      'A floating staircase, corridor, and cabins are unified by an oversized curved wall with irregular perforations that bring light into the interior.',
      'The linear accelerator room is designed with a warm, residential character rather than the cold atmosphere of a diagnostic clinic.',
    ],
  },
  {
    assetDir: 'united', name: 'United Hospital & Research Centre', type: 'Healthcare architecture', year: 2013,
    description: 'A welcoming healthcare environment combines contemporary hospital needs with warm, legible spaces.',
    details: [
      'The hospital takes a holistic view of care, aiming to create a friendly, welcoming environment for patients and the relatives who accompany them.',
      'Modern glass and aluminum panels are balanced with brick, expressing respect for tradition alongside a forward-looking approach to medical innovation.',
      'A landscaped court provides a separate inpatient entrance and helps keep the main lobby clear. Distinct interior colors aid wayfinding, while windows provide views and natural light.',
    ],
  },
  {
    assetDir: 'ashraf', name: 'Ashraf Residence', type: 'Residential architecture', year: 2014,
    description: 'A private residence shaped around the rhythms of home, with considered spaces for gathering and retreat.',
    details: ['Ashraf Residence explores a thoughtful balance between shared family spaces and private corners, bringing a calm residential character to everyday living.'],
  },
  {
    assetDir: 'bgs', name: 'BGS Institutes', type: 'Institutional architecture', year: 2017,
    description: 'An institutional campus project that brings learning, movement, and shared student life into focus.',
    details: ['The BGS Institutes project considers how campus buildings can support focused learning while creating welcoming places for students and the wider institution to meet.'],
  },
  {
    assetDir: 'township', name: 'Town Ship', type: 'Urban planning', year: 2007,
    description: 'A larger-scale planning study considers how homes, shared amenities, and open spaces work together.',
    details: ['The Town Ship project looks at the relationship between residential areas, shared amenities, movement, and open space as parts of a coherent community plan.'],
  },
  {
    assetDir: 'boathouse', name: 'Boat House', type: 'Residential architecture', year: 2014, area: '9,600 sq ft', configuration: 'G+1', videoId: 'RoY3gpefuwo',
    description: 'A boat-inspired roof and generous lawn create a gathering place for a family and its traditions.',
    details: [
      'Named for its boat-shaped roof, the house welcomes a traditional boat at the entrance, honoring an object the doctor clients treasured.',
      'The 9,600-square-foot home was designed for a family to gather each year in memory of their ancestral joint-family house.',
      'A generous lawn doubles as a stage for dance practice and family performances, reflecting the clients’ love of traditional dance.',
    ],
  },
  {
    assetDir: 'worship', name: 'Worship', type: 'Religious architecture', year: 2009,
    description: 'A series of proposals explores how architecture can express faith while making room for shared reflection.',
    details: [
      'Places of worship invite careful thought about how religious ideas take form in architecture. This portfolio includes projects at different stages, from proposals to realized designs.',
      'One campus proposal brings Hindu, Christian, and Islamic prayer spaces together with a meditation space around a shared plaza beneath a tensile canopy. Another places different faiths within one building, using distinct entrances and motifs. A Hindu temple explores the temple spine through a cubist vocabulary.',
    ],
  },
  {
    assetDir: 'township', slug: 'gated-community', name: 'Gated Community', type: 'Community planning', year: 2010,
    description: 'A residential community plan brings homes, landscape, and shared amenities into a connected whole.',
    details: ['The Gated Community project considers how a clear plan can connect residential streets, shared amenities, and landscaped open spaces into a welcoming neighborhood.'],
  },
  {
    assetDir: 'pes_hsptl', name: 'PES Hospital', type: 'Healthcare architecture', year: 2013,
    description: 'A healthcare facility planned around clear circulation, supportive surroundings, and the changing needs of care.',
    details: [
      'Hospital design must coordinate complex, fast-changing requirements across medicine, engineering, and patient support. The building also shapes how people feel during vulnerable moments.',
      'The design considers clear distribution of functions, site context, outside views, green spaces, finishes, materials, color, and light to support comfort and reduce stress.',
    ],
  },
  {
    assetDir: 'competition', name: 'Competition Entries', type: 'Competition entry', year: null,
    description: 'A selection of competition proposals captures ideas tested through architectural briefs and design exploration.',
    details: ['Competition Entries brings together proposals developed in response to varied briefs, showing the studio’s exploration of architectural ideas and possible futures.'],
  },
  {
    assetDir: 'golden_grand', name: 'Golden Grand', type: 'Architecture', year: 2010,
    description: 'A built-environment project exploring a clear architectural identity and a considered relationship to its setting.',
    details: ['Golden Grand is presented as a distinct architectural project in the portfolio, with its own setting, spatial character, and design response.'],
  },
  {
    assetDir: 'leaf', name: 'Leaf House', type: 'Residential architecture', year: 2011,
    description: 'A sculptural concrete home uses a carefully choreographed entry and material contrast to shape light and shadow.',
    details: [
      'The design began with three goals: a carefully choreographed entry sequence, clarity of materials, and a sculptural presence.',
      'Limited front-facing windows reinforce the building’s sculptural character. Passing through the opening reveals the thickness and solidity of the concrete walls.',
      'Wood, stone slabs, and concrete combine to create shifting patterns of light and shadow and a warm atmosphere within the home.',
    ],
  },
  {
    assetDir: 'adharsh', name: 'Adarsh Villa', type: 'Residential architecture', year: 2012,
    description: 'A contemporary villa balances open living spaces with privacy, landscape, and a warm residential palette.',
    details: ['Adarsh Villa brings together comfortable family spaces, a measured material palette, and a considered connection between the home and its landscape.'],
  },
  {
    assetDir: 'trivandrum_house', name: 'Trivandrum House', type: 'Residential architecture', year: 2008, location: 'Trivandrum, Kerala', area: '3,500 sq ft',
    description: 'A young couple’s home draws on Kerala vernacular traditions through a courtyard, sit-out, and local stone.',
    details: [
      'The house was conceived for a young couple working in the United States who wanted a home shaped by traditional Kerala vernacular architecture.',
      'A courtyard and sit-out mark the approach to the main door, giving the entrance an intimate character that is reinforced by the extensive use of local stone.',
    ],
  },
  {
    assetDir: 'lgcl', name: 'LGCL Villa', type: 'Residential architecture', year: 2009,
    description: 'A restrained palette of pale walls and wood-finished floors gives the interiors a quiet, cohesive character.',
    details: ['Pale walls and wood-finished flooring establish a subtle blend of colors, allowing selected features, furnishings, and the overall interior treatment to stand out.'],
  },
  {
    assetDir: 'eagleton', name: 'Eagleton Residence', type: 'Residential architecture', year: 2014,
    description: 'A private home set within its landscape, balancing welcoming shared spaces with quieter places to retreat.',
    details: ['Eagleton Residence is organized around comfortable family living, with a balance of shared spaces, private rooms, and a considered response to its setting.'],
  },
  {
    assetDir: 'ravikumar', name: 'Ravikumar', type: 'Residential architecture', year: 2013,
    description: 'A residential project shaped around its owners, with an emphasis on practical planning and a sense of home.',
    details: ['The Ravikumar project explores a personal residential brief through practical room planning and a welcoming domestic character.'],
  },
  {
    assetDir: 'melwin', name: 'Melwin Residence', type: 'Residential architecture', year: 2014,
    description: 'A home designed for everyday comfort, with spaces that support both family life and quiet moments.',
    details: ['Melwin Residence brings everyday family needs into a considered home, balancing comfortable shared areas with moments of privacy.'],
  },
  {
    assetDir: 'boomerang', name: 'The Boomerang', type: 'Architecture', year: 2014,
    description: 'A distinctive architectural project explored through a sequence of forms, views, and material details.',
    details: ['The Boomerang presents a distinctive architectural composition, bringing form, material, and the experience of moving through space into focus.'],
  },
]

function getProjectImages(assetDir) {
  if (!assetDir) return []

  const directory = `../assets/img/${assetDir}/`
  return Object.entries(projectImageModules)
    .filter(([path]) => path.startsWith(directory))
    .sort(([first], [second]) => {
      const firstNumber = Number(first.split('/').pop().replace('.jpg', ''))
      const secondNumber = Number(second.split('/').pop().replace('.jpg', ''))
      return firstNumber - secondNumber
    })
    .map(([, image]) => image)
}

export const projects = projectCatalog.map((project, index) => {
  const images = getProjectImages(project.assetDir)
  const slug = project.slug || (project.assetDir === 'form' ? 'farm-house' : project.assetDir.replaceAll('_', '-'))

  return {
    ...project,
    number: String(index + 1).padStart(2, '0'),
    slug,
    images,
    image: images[0] || null,
    className: index % 4 === 0 || index % 4 === 3 ? 'project-tall' : 'project-wide',
  }
})

export const featuredProjects = projects.slice(0, 4)

export const services = [
  { number: '01', slug: 'architectural-design', title: 'Architectural design', description: 'Places shaped around how you live, work, and connect.', image: homeTwo },
  { number: '02', slug: 'interior-design', title: 'Interior design', description: 'Material-led interiors with a quiet sense of character.', image: diningHall },
  { number: '03', slug: '3d-visualization', title: '3D visualization', description: 'A clear, immersive view of your space before it is built.', image: home },
  { number: '04', slug: 'planning-consultation', title: 'Planning & consultation', description: 'A considered first step, from feasibility to finish.', image: planningSketch },
]

export const planningBlueprints = [
  { title: 'Residential layout', alt: 'Overhead residential floor plan rendering', image: planningLayout },
  { title: 'Front elevation', alt: 'Architectural front elevation drawing', image: planningElevation },
  { title: 'Ground floor plan', alt: 'Measured ground floor plan drawing', image: planningSketch },
]

export const spaces = [
  { name: 'Living room', slug: 'living-room', category: 'Interiors', number: '01', image: livingRoom, description: 'A serene living room with layered natural textures, soft light, and thoughtful details that make everyday moments feel special.' },
  { name: 'Kitchen & dining', slug: 'kitchen-dining', category: 'Interiors', number: '02', image: diningHall, description: 'A connected kitchen and dining space designed for easy movement, generous gathering, and materials that age beautifully.' },
  { name: 'Bedroom', slug: 'bedroom', category: 'Interiors', number: '03', image: bedroom, description: 'A quiet bedroom retreat with a restrained palette, tactile finishes, and a gentle relationship with daylight.' },
  { name: 'Balcony', slug: 'balcony', category: 'Interiors', number: '04', image: balcony, description: 'An open-air extension of the home, balancing privacy, greenery, and a relaxed view of the outdoors.' },
  { name: 'Residence', slug: 'residence', category: 'Architecture', number: '05', image: home, description: 'A contemporary home composed with clear geometry, natural materials, and a welcoming connection to its setting.' },
  { name: 'Garden residence', slug: 'garden-residence', category: 'Architecture', number: '06', image: homeTwo, description: 'A garden-facing residence that brings landscape, filtered light, and quiet living into one continuous experience.' },
  { name: 'Modern villa', slug: 'modern-villa', category: 'Architecture', number: '07', image: homeThree, description: 'A modern villa with a calm architectural profile, generous glazing, and warm material contrasts.' },
]
