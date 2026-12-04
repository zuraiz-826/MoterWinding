/**
 * Page metadata and service page content.
 *
 * This file is intentionally free of JSX and asset imports so it can also be
 * read directly by the Node prerender script. Verified business facts only:
 * no invented prices, ratings, warranties, certifications or turnaround times.
 */

export const HOME_META = {
  path: '/',
  navLabel: 'Home',
  title: 'Electric Motor Rewinding & Pump Repair Dubai | Azhar Suhail',
  description:
    'Electric motor rewinding, water pump and industrial equipment repair in Ras Al Khor, Dubai. Contact Azhar Suhail Equipment Repairing for inspections and quotations.',
};

export const CONTACT_META = {
  path: '/contact-us',
  navLabel: 'Contact Us',
  title: 'Contact Us | Azhar Suhail Equipment Repairing Dubai',
  description:
    'Contact Azhar Suhail Equipment Repairing in Ras Al Khor Industrial Area, Dubai. Call, WhatsApp or send an enquiry about motor, pump or generator repairs.',
};

export const NOT_FOUND_META = {
  path: '/404',
  navLabel: 'Page Not Found',
  title: 'Page Not Found | Azhar Suhail Equipment Repairing',
  description:
    'The page you are looking for could not be found. Browse our motor, pump and generator repair services in Dubai.',
  noindex: true,
};

const SERVICE_INDUSTRIES = [
  'Swimming pool maintenance companies',
  'Equipment rental companies',
  'Construction contractors',
  'Factories and industrial facilities',
  'Facilities management companies',
  'Hotels and property managers',
];

export const SERVICES = [
  {
    slug: 'electric-motor-repair-dubai',
    path: '/electric-motor-repair-dubai',
    navLabel: 'Electric Motor Repair',
    cardTitle: 'Electric Motor Repair',
    homeOrder: null,
    title: 'Electric Motor Repair Dubai | Azhar Suhail',
    description:
      'Electric motor repair in Ras Al Khor, Dubai. Inspection, repair and rewinding for motors used in pumps, generators and industrial equipment.',
    h1: 'Electric Motor Repair in Dubai',
    heroText:
      'Inspection and repair for electric motors used in pumps, generators and industrial equipment, handled at our workshop in Ras Al Khor Industrial Area.',
    imageKey: 'electricMotor',
    imageAlt: 'Industrial electric motor with a ribbed casing and drive shaft',
    intro: [
      'When a motor fails to start, overheats or begins to run noisily, the cause is not always obvious. Our first step is to inspect the motor and identify what has actually failed before recommending a repair.',
      'Azhar Suhail Equipment Repairing works with commercial and industrial customers across Dubai. Motors can be brought to our Ras Al Khor workshop for assessment, and repairs are carried out only after you approve the quotation. If the winding is damaged, rewinding can be included in the repair.',
    ],
    problems: [
      'The motor does not start, or the supply trips when it is switched on.',
      'The motor runs hot or shuts down after a short period of operation.',
      'There is unusual noise, vibration or a burning smell.',
      'The motor has been overloaded, overheated or exposed to moisture.',
      'The motor runs intermittently or has already been repaired before.',
      'The winding shows visible damage or the motor has lost power.',
    ],
    equipment: [
      'Electric motors used on pumps, generators and bar bending machines.',
      'Motors from industrial equipment brought to the workshop.',
      'Motor stators assessed for repair or rewinding.',
    ],
    process: [
      {
        title: 'Enquiry',
        text: 'Send the motor details, a photo and a description of the fault by phone, WhatsApp or the enquiry form.',
      },
      {
        title: 'Inspection',
        text: 'We inspect the motor at the Ras Al Khor workshop and identify the likely cause of the failure.',
      },
      {
        title: 'Quotation',
        text: 'You receive a quotation based on the inspection findings and the proposed repair.',
      },
      {
        title: 'Approval',
        text: 'No repair work begins until you approve the quotation.',
      },
      {
        title: 'Repair',
        text: 'We carry out the approved repair and include motor rewinding if the winding is found to be damaged.',
      },
      {
        title: 'Testing',
        text: 'The repaired motor is checked before it is ready for handover.',
      },
      {
        title: 'Collection or delivery',
        text: 'We confirm collection or return arrangements with you once the repair is complete.',
      },
    ],
    industries: SERVICE_INDUSTRIES,
    ctaText:
      'Send us the motor details and a photo on WhatsApp for an initial assessment.',
    related: [
      'motor-rewinding-dubai',
      'water-pump-repair-dubai',
      'pool-pump-repair-dubai',
      'generator-repair-dubai',
    ],
  },
  {
    slug: 'motor-rewinding-dubai',
    path: '/motor-rewinding-dubai',
    navLabel: 'Motor Rewinding',
    cardTitle: 'Motor Rewinding',
    homeOrder: 1,
    title: 'Motor Rewinding Dubai | Azhar Suhail',
    description:
      'Motor rewinding in Dubai. Stator inspection, rewinding and testing at our Ras Al Khor Industrial Area workshop for pumps and industrial equipment.',
    h1: 'Motor Rewinding in Dubai',
    heroText:
      'Stator inspection and rewinding for electric motors at our Ras Al Khor workshop, with the repair explained and quoted before work begins.',
    imageKey: 'motorRewinding',
    imageAlt:
      'Close-up of copper windings inside an electric motor stator in a workshop',
    intro: [
      'A motor that has overheated, burnt its winding or lost insulation often needs more than a replacement part. Rewinding restores the stator winding so the motor can be returned to service.',
      'We assess the motor first to confirm that rewinding is the right repair. If the damage extends beyond the winding, we explain what else needs attention before any work is approved. Our workshop is in Ras Al Khor Industrial Area, Dubai.',
    ],
    problems: [
      'The motor has burnt out or the winding is visibly damaged.',
      'The motor overheats and shuts down during use.',
      'The motor trips the supply or fails to start.',
      'There is a burning smell while the motor is running.',
      'Moisture, dust or contamination has entered the motor.',
      'A previous repair has failed and the motor needs reassessment.',
    ],
    equipment: [
      'Motor stators from pumps and industrial equipment.',
      'Motors with damaged or failed windings.',
      'Motors inspected and approved for rewinding.',
    ],
    process: [
      {
        title: 'Enquiry',
        text: 'Tell us the motor details and what happened before it stopped working. Photos of the nameplate and winding can help.',
      },
      {
        title: 'Inspection',
        text: 'We inspect the motor and winding to confirm the extent of the damage.',
      },
      {
        title: 'Quotation',
        text: 'The quotation explains the rewinding work and any related repairs identified during inspection.',
      },
      {
        title: 'Approval',
        text: 'Rewinding starts only after you approve the quotation.',
      },
      {
        title: 'Repair',
        text: 'The stator is rewound at our Ras Al Khor workshop.',
      },
      {
        title: 'Testing',
        text: 'The motor is checked before handover.',
      },
      {
        title: 'Collection or delivery',
        text: 'We agree collection or return arrangements with you when the work is finished.',
      },
    ],
    industries: SERVICE_INDUSTRIES,
    ctaText:
      'Share a photo of the motor nameplate and winding on WhatsApp to start the assessment.',
    related: [
      'electric-motor-repair-dubai',
      'submersible-pump-repair-dubai',
      'water-pump-repair-dubai',
      'pool-pump-repair-dubai',
    ],
  },
  {
    slug: 'pool-pump-repair-dubai',
    path: '/pool-pump-repair-dubai',
    navLabel: 'Swimming Pool Pump Repair',
    cardTitle: 'Pool Pumps',
    homeOrder: 2,
    title: 'Swimming Pool Pump Repair Dubai | Azhar Suhail',
    description:
      'Swimming pool pump repair in Dubai for pool maintenance companies, hotels and property managers. Inspection, repair and testing in Ras Al Khor.',
    h1: 'Swimming Pool Pump Repair in Dubai',
    heroText:
      'Pool pump inspection and repair for maintenance companies, hotels and property managers, carried out at our Ras Al Khor workshop.',
    imageKey: 'poolPump',
    imageAlt: 'Black swimming pool pump with a clear strainer lid',
    intro: [
      'A pool pump that loses prime, runs noisily or stops moving water affects the whole pool. We inspect both the pump and its motor to find out whether the problem is mechanical, electrical or caused by the motor.',
      'Pumps can be sent to our Ras Al Khor Industrial Area workshop for assessment. We explain the findings, quote the repair, and test the pump before it is returned to service.',
    ],
    problems: [
      'The pump will not prime or keeps losing prime.',
      'Water flow is weaker than usual.',
      'The pump is noisy or vibrating.',
      'The motor overheats, trips or will not start.',
      'There are leaks or damaged components around the pump.',
      'The pump switches on and off repeatedly.',
    ],
    equipment: [
      'Swimming pool pumps from villas, hotels and managed pools.',
      'Pool pump motors assessed for repair or rewinding.',
      'Pumps brought to the workshop for inspection.',
    ],
    process: [
      {
        title: 'Enquiry',
        text: 'Send the pump model, a photo and a description of the problem, or arrange to bring the pump to the workshop.',
      },
      {
        title: 'Inspection',
        text: 'We inspect the pump and motor to identify the cause of the problem.',
      },
      {
        title: 'Quotation',
        text: 'The quotation covers the repair work needed, based on what we find.',
      },
      {
        title: 'Approval',
        text: 'We begin work only after you approve the quotation.',
      },
      {
        title: 'Repair',
        text: 'We repair the pump and rewind the motor if required.',
      },
      {
        title: 'Testing',
        text: 'The pump is tested before handover.',
      },
      {
        title: 'Collection or delivery',
        text: 'We confirm collection or delivery arrangements with you.',
      },
    ],
    industries: [
      'Swimming pool maintenance companies',
      'Hotels and hospitality properties',
      'Property managers and villa communities',
      'Facilities management companies',
      'Equipment rental companies',
      'Construction contractors',
    ],
    ctaText:
      'Send the pool pump model and a photo on WhatsApp, or call us to discuss the fault.',
    related: [
      'water-pump-repair-dubai',
      'submersible-pump-repair-dubai',
      'motor-rewinding-dubai',
      'electric-motor-repair-dubai',
    ],
  },
  {
    slug: 'water-pump-repair-dubai',
    path: '/water-pump-repair-dubai',
    navLabel: 'Water Pump Repair',
    cardTitle: 'Water Pumps',
    homeOrder: 4,
    title: 'Water Pump Repair Dubai | Azhar Suhail',
    description:
      'Water pump repair in Dubai. Inspection, repair and testing for building, facility and industrial water pumps at our Ras Al Khor workshop.',
    h1: 'Water Pump Repair in Dubai',
    heroText:
      'Water pump inspection and repair for buildings, facilities and industrial sites, handled at our workshop in Ras Al Khor Industrial Area.',
    imageKey: 'waterPump',
    imageAlt:
      'Multistage water pump with a black motor and stainless steel pump body',
    intro: [
      'Water pumps sit behind everyday building services, so a drop in pressure or a pump that will not start needs a clear diagnosis. We inspect the pump and motor to separate a pump problem from a motor or electrical fault.',
      'Our workshop in Ras Al Khor Industrial Area serves facilities management teams, property managers, hotels, factories and contractors across Dubai. Repairs proceed only after a quotation is approved.',
    ],
    problems: [
      'The pump produces no water or loses pressure.',
      'The pump runs but does not move water.',
      'There are leaks around the pump or its connections.',
      'The pump overheats or trips the supply.',
      'The pump is noisy or vibrating during operation.',
      'The motor will not start or runs intermittently.',
    ],
    equipment: [
      'Water pumps used in buildings and facilities.',
      'Water pump motors assessed for repair or rewinding.',
      'Pumps sent to the workshop for inspection.',
    ],
    process: [
      {
        title: 'Enquiry',
        text: 'Describe the pump, its application and the symptoms. Photos of the pump and nameplate help us prepare.',
      },
      {
        title: 'Inspection',
        text: 'We inspect the pump and motor at the workshop and identify the fault.',
      },
      {
        title: 'Quotation',
        text: 'You receive a clear quotation for the repair work required.',
      },
      {
        title: 'Approval',
        text: 'Work starts only after you approve the quotation.',
      },
      {
        title: 'Repair',
        text: 'We carry out the approved repair, including rewinding if the motor winding is damaged.',
      },
      {
        title: 'Testing',
        text: 'The repaired pump is checked before handover.',
      },
      {
        title: 'Collection or delivery',
        text: 'We agree collection or return arrangements with you once testing is complete.',
      },
    ],
    industries: [
      'Facilities management companies',
      'Property managers and building owners',
      'Hotels and hospitality properties',
      'Factories and industrial facilities',
      'Construction contractors',
      'Swimming pool maintenance companies',
    ],
    ctaText:
      'Tell us the pump type and the problem on WhatsApp, or call the workshop to discuss the repair.',
    related: [
      'submersible-pump-repair-dubai',
      'pool-pump-repair-dubai',
      'electric-motor-repair-dubai',
      'motor-rewinding-dubai',
    ],
  },
  {
    slug: 'submersible-pump-repair-dubai',
    path: '/submersible-pump-repair-dubai',
    navLabel: 'Submersible Pump Repair',
    cardTitle: 'Submersible Pumps',
    homeOrder: 6,
    title: 'Submersible Pump Repair Dubai | Azhar Suhail',
    description:
      'Submersible pump repair in Dubai. Inspection, repair and motor rewinding for submersible pumps used in water and sewage applications.',
    h1: 'Submersible Pump Repair in Dubai',
    heroText:
      'Inspection and repair for submersible pumps used in water and sewage applications, carried out at our Ras Al Khor workshop.',
    imageKey: 'submersiblePump',
    imageAlt: 'Stainless steel submersible pump with a red float switch',
    intro: [
      'Submersible pumps work underwater, which makes early diagnosis important. If the pump stops lifting water, trips the supply or overheats, we inspect the unit at our workshop to find out whether the pump, motor or another component has failed.',
      'Where a submersible pump motor is damaged, rewinding can be assessed as part of the repair. We quote before work begins and test the pump before handover.',
    ],
    problems: [
      'The pump does not lift water.',
      'The pump trips the supply when it starts.',
      'The motor overheats or cuts out during operation.',
      'Water flow is reduced or intermittent.',
      'The pump is noisy or vibrating.',
      'The unit has been used in dirty or contaminated water.',
    ],
    equipment: [
      'Submersible pumps used in water and sewage applications.',
      'Submersible pump motors assessed for repair or rewinding.',
      'Units brought to the workshop for inspection.',
    ],
    process: [
      {
        title: 'Enquiry',
        text: 'Send the pump details and symptoms such as no water, tripping or overheating, with photos if available.',
      },
      {
        title: 'Inspection',
        text: 'We inspect the pump and motor at the workshop to establish what has failed.',
      },
      {
        title: 'Quotation',
        text: 'The quotation sets out the repair work identified during inspection.',
      },
      {
        title: 'Approval',
        text: 'No repair work starts until you approve the quotation.',
      },
      {
        title: 'Repair',
        text: 'We repair the pump and include motor rewinding where it is needed and approved.',
      },
      {
        title: 'Testing',
        text: 'The repaired unit is checked before handover.',
      },
      {
        title: 'Collection or delivery',
        text: 'We confirm collection or return arrangements with you when the pump is ready.',
      },
    ],
    industries: [
      'Facilities management companies',
      'Property managers and building owners',
      'Water and sewage management operators',
      'Factories and industrial facilities',
      'Hotels and hospitality properties',
      'Construction contractors',
    ],
    ctaText:
      'Send the submersible pump details and symptoms on WhatsApp to arrange an inspection.',
    related: [
      'water-pump-repair-dubai',
      'motor-rewinding-dubai',
      'electric-motor-repair-dubai',
      'pool-pump-repair-dubai',
    ],
  },
  {
    slug: 'generator-repair-dubai',
    path: '/generator-repair-dubai',
    navLabel: 'Generator Repair',
    cardTitle: 'Generators',
    homeOrder: 3,
    title: 'Generator Repair & Servicing Dubai | Azhar Suhail',
    description:
      'Generator repair and servicing in Dubai. Inspection, servicing and repair for commercial and industrial generators at our Ras Al Khor workshop.',
    h1: 'Generator Repair and Servicing in Dubai',
    heroText:
      'Generator inspection, servicing and repair for commercial and industrial sites, handled at our workshop in Ras Al Khor Industrial Area.',
    imageKey: 'generator',
    imageAlt: 'Portable generator with a red fuel tank and black frame',
    intro: [
      'A generator that will not start or cuts out when it is needed can interrupt work and building services. We inspect the generator, identify what needs attention and quote the servicing or repair before work begins.',
      'Generators from construction sites, factories, hotels and managed properties are brought to our Ras Al Khor workshop. We check the unit before handover and explain what has been done.',
    ],
    problems: [
      'The generator will not start.',
      'It starts and then cuts out.',
      'The generator overheats during operation.',
      'There is unusual noise or vibration.',
      'The unit trips during operation.',
      'Routine servicing has been missed.',
    ],
    equipment: [
      'Commercial and industrial generators.',
      'Generator units brought to the workshop for servicing.',
      'Generator motors assessed for repair or rewinding where required.',
    ],
    process: [
      {
        title: 'Enquiry',
        text: 'Tell us the generator make, model and fault, with photos if possible.',
      },
      {
        title: 'Inspection',
        text: 'We inspect the generator and identify what needs servicing or repair.',
      },
      {
        title: 'Quotation',
        text: 'You receive a quotation for the agreed servicing or repair work.',
      },
      {
        title: 'Approval',
        text: 'Work begins only after you approve the quotation.',
      },
      {
        title: 'Repair',
        text: 'We carry out the approved servicing or repair work at our workshop.',
      },
      {
        title: 'Testing',
        text: 'The generator is checked before handover.',
      },
      {
        title: 'Collection or delivery',
        text: 'We confirm collection or return arrangements with you.',
      },
    ],
    industries: [
      'Construction contractors',
      'Factories and industrial facilities',
      'Hotels and hospitality properties',
      'Facilities management companies',
      'Property managers',
      'Equipment rental companies',
    ],
    ctaText:
      'Send the generator make, model and fault details on WhatsApp to arrange an inspection.',
    related: [
      'electric-motor-repair-dubai',
      'motor-rewinding-dubai',
      'bar-bending-motor-repair-dubai',
      'water-pump-repair-dubai',
    ],
  },
  {
    slug: 'bar-bending-motor-repair-dubai',
    path: '/bar-bending-motor-repair-dubai',
    navLabel: 'Bar Bending Motor Repair',
    cardTitle: 'Bar Bending Motors',
    homeOrder: 5,
    title: 'Bar Bending Motor Repair Dubai | Azhar Suhail',
    description:
      'Bar bending motor repair in Dubai for construction contractors and equipment rental companies. Inspection, repair and rewinding in Ras Al Khor.',
    h1: 'Bar Bending Motor Repair in Dubai',
    heroText:
      'Motor repair for bar bending machines used by construction contractors and equipment rental companies in Dubai.',
    imageKey: 'barBendingMotor',
    imageAlt: 'Yellow and grey bar bending machine',
    intro: [
      'A bar bending machine that stops mid-bend, loses power or overheats holds up work on site. We inspect the motor and the machine, identify the failure and quote the repair before proceeding.',
      'Bar bending motors are handled at our Ras Al Khor Industrial Area workshop. Where the motor winding is damaged, rewinding can be included in the repair.',
    ],
    problems: [
      'The machine stops working under load.',
      'The motor overheats during use.',
      'There is a burning smell or visible damage.',
      'The motor will not start or trips the supply.',
      'The machine runs noisily or vibrates.',
      'The motor has failed after repeated overload.',
    ],
    equipment: [
      'Bar bending machines used on construction sites.',
      'Bar bending machine motors.',
      'Motors removed from the machine for workshop repair.',
    ],
    process: [
      {
        title: 'Enquiry',
        text: 'Send the machine and motor details, plus a photo of the nameplate if available.',
      },
      {
        title: 'Inspection',
        text: 'We inspect the motor and the machine to identify the cause of the failure.',
      },
      {
        title: 'Quotation',
        text: 'The quotation covers the repair work needed.',
      },
      {
        title: 'Approval',
        text: 'No work starts until you approve the quotation.',
      },
      {
        title: 'Repair',
        text: 'We repair the motor and rewind it if the winding is damaged.',
      },
      {
        title: 'Testing',
        text: 'The repaired motor is checked before handover.',
      },
      {
        title: 'Collection or delivery',
        text: 'We agree collection or return arrangements with you.',
      },
    ],
    industries: [
      'Construction contractors',
      'Equipment rental companies',
      'Factories and industrial facilities',
      'Facilities management companies',
    ],
    ctaText:
      'Send us a photo of the bar bending machine motor on WhatsApp to start the assessment.',
    related: [
      'electric-motor-repair-dubai',
      'motor-rewinding-dubai',
      'generator-repair-dubai',
      'water-pump-repair-dubai',
    ],
  },
];

export const INDEXABLE_ROUTES = [
  HOME_META,
  ...SERVICES.map(({ path, title, description, navLabel }) => ({
    path,
    title,
    description,
    navLabel,
  })),
  CONTACT_META,
];

export const HOME_SERVICE_SLUGS = SERVICES.filter(
  (service) => service.homeOrder !== null,
)
  .sort((a, b) => a.homeOrder - b.homeOrder)
  .map((service) => service.slug);

export function getService(slug) {
  return SERVICES.find((service) => service.slug === slug);
}

export function getRouteMeta(pathname) {
  if (pathname === '/') return HOME_META;
  if (pathname === '/contact-us') return CONTACT_META;
  const service = SERVICES.find((item) => item.path === pathname);
  return service || NOT_FOUND_META;
}
