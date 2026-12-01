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

export const projects = [
  { number: '01', slug: 'courtyard-house', name: 'The Courtyard House', type: 'Private residence', location: 'Pune, Maharashtra', image: home, className: 'project-tall', description: 'A light-filled family home organized around a quiet courtyard, where native planting and filtered daylight become part of everyday life.' },
  { number: '02', slug: 'quiet-retreat', name: 'A Quiet Retreat', type: 'Interior architecture', location: 'Bengaluru, Karnataka', image: bedroom, className: 'project-wide', description: 'A restful urban home shaped by tactile finishes, warm timber, and a measured palette that makes room for calm.' },
  { number: '03', slug: 'open-house', name: 'The Open House', type: 'Residential architecture', location: 'Mumbai, Maharashtra', image: balcony, className: 'project-wide', description: 'A contemporary residence that softens the boundary between inside and out with generous openings and layered terraces.' },
  { number: '04', slug: 'gather-and-dine', name: 'Gather & Dine', type: 'Interior design', location: 'Hyderabad, Telangana', image: diningHall, className: 'project-tall', description: 'A welcoming dining interior built around natural stone, considered lighting, and the pleasure of gathering together.' },
]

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
