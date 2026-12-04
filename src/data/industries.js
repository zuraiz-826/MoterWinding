import swimmingPools from '../assets/optimized/industires-1.jpg';
import realEstate from '../assets/optimized/industires-2.jpg';
import waterAndSewage from '../assets/industires-3.jpg';
import manufacturing from '../assets/optimized/industires-4.jpg';
import hospitality from '../assets/industires-5.jpg';
import construction from '../assets/industires-6.jpg';

/**
 * Industry content verified against the services the workshop offers.
 * Pricing, discounts and maintenance-package claims from the old site were
 * removed because they could not be confirmed.
 */
export const INDUSTRIES = [
  {
    id: 'SwimmingPools',
    title: 'Swimming Pools',
    image: swimmingPools,
    alt: 'Infinity swimming pool overlooking a hillside at sunset',
    points: [
      'Pool pump repair, motor rewinding and maintenance support for pool equipment.',
      'Support for swimming pool maintenance companies, hotels and managed pools.',
    ],
  },
  {
    id: 'RealEstate',
    title: 'Real Estate (Residential and Commercial)',
    image: realEstate,
    alt: 'Modern residential building facade against a blue sky',
    points: [
      'Repair support for building water pumps, motors and generators.',
      'For property managers, facilities management teams and building owners.',
    ],
  },
  {
    id: 'WaterAndSewage',
    title: 'Water and Sewage Management',
    image: waterAndSewage,
    alt: 'Worker in safety gear inspecting a water treatment tank',
    points: [
      'Submersible and water pump repair for water and sewage applications.',
      'Motor rewinding where pump motors are damaged.',
    ],
  },
  {
    id: 'ManufacturingAndIndustry',
    title: 'Manufacturing and Industry',
    image: manufacturing,
    alt: 'Forklift moving a pallet inside a warehouse',
    points: [
      'Industrial motor rewinding, motor repair and pump repair.',
      'Generator servicing for factories and production facilities.',
    ],
  },
  {
    id: 'Hospitality',
    title: 'Hospitality',
    image: hospitality,
    alt: 'Hotel entrance with a staff member greeting guests',
    points: [
      'Pool pump, water pump and motor repair for hotel properties.',
      'Support for hotels, resorts and serviced properties.',
    ],
  },
  {
    id: 'constructionsCompanies',
    title: 'Construction Companies',
    image: construction,
    alt: 'Construction workers on a reinforced concrete slab at a building site',
    points: [
      'Bar bending motor repair and water pump support for construction sites.',
      'For construction contractors and equipment rental companies.',
    ],
  },
];
