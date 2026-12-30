// Active site configuration (created from src/presets/robot.ts). Edit freely.
// Preset: Robotics — WO Industry Media site for robots: home cleaning, lawn and garden, service and delivery,
// warehouse and logistics, industrial robots and humanoids.
import { defineSite } from './config/types';

export default defineSite({
  id: 'robot',
  name: 'robowo.news',
  domain: 'robowo.news',
  logo: { text: 'robowo', suffix: '.news', mark: 'ro' },
  brandName: 'Robot World News',
  alternateNames: ['Robot World News & Robot Directory'],
  tagline: 'Robot World News',
  description:
    'Robot news and a robot directory from Europe, the US & China — in English. Cleaning and lawn robots, service and delivery robots, logistics, industrial robots and humanoids.',
  email: 'hello@robowo.news',
  publisher: 'WO Industry Media',
  newsroom: 'robowo.news Newsroom',
  github: { repo: 'hogoai/robowo.news', branch: 'main' },
  topic: 'robotics',

  theme: {
    brand: '#17133a',
    brand2: '#3b3477',
    accent: '#7ff0c8',
    heroFrom: '#0d0a26',
    heroTo: '#221c55',
    link: '#4b3fc2',
    linkDark: '#a99ffb',
  },

  home: {
    seoTitle: 'Robot World News & Robot Directory',
    seoDescription:
      'Robot World News: robot news, reviews and a robot directory from Europe, the United States and China — home, garden, service, logistics and industrial robots, in English.',
    kicker: 'Robot World News & Robot Directory',
    title: 'The Robot World,',
    titleEm: 'Beyond Borders.',
    lead: 'Robots for homes, gardens, restaurants, warehouses and factories, from Europe, the United States and China — in English.',
    regionsTitle: 'Around the Robot World',
  },

  weekly: {
    name: 'ROBOWO Global Robot Weekly',
    pageTitle: 'Weekly: the week in robotics',
  },

  technology: {
    description: 'Technical analysis of robot navigation, manipulation, actuators and sensors, embodied AI and how robots are deployed.',
    lead: 'How robots see, move and work, and what it takes to deploy them in homes, shops and factories.',
  },

  about: {
    intro: [
      'robowo.news covers the robot industry in Europe, the United States and China in English: robot vacuums and lawn mowers, service and delivery robots, warehouse automation, industrial robots and humanoids, plus a directory of the robots and the companies that make them.',
      'Chinese companies now lead in several robot categories, from home cleaning to wire-free lawn mowers, and most of their buyers are in Europe and North America. We put developments from all three regions side by side.',
    ],
  },
  advertise: {
    intro:
      'robowo.news covers the robot industry in Europe, the United States and China in English. We help robot makers reach buyers, distributors, integrators and operators across all three regions, especially Chinese companies expanding into Europe.',
  },

  fairs: {
    title: 'Robotics Trade Fairs',
    lead: 'The key robotics, automation and smart-home trade fairs in Europe, the US, China and beyond, with dates, venues and our coverage.',
    partnerPitch:
      'Organising a robotics, automation or smart-home trade fair? We work with organisers as a media partner: English-language previews and on-site reporting, event listings, banners and newsletter features that reach robot makers, integrators and buyers in Europe, the US and China — including Chinese companies exhibiting abroad.',
  },

  regions: [
    {
      id: 'europe',
      label: 'Europe',
      name: 'Europe',
      inSentence: 'Europe',
      focus: 'Industrial automation, cobots, logistics robots, garden robots and EU rules.',
      intro: 'Europe’s robot story: industrial automation and cobots, warehouse robots, the largest market for robotic lawn mowers, and EU rules such as the Machinery Regulation and the AI Act.',
      color: '#2b5fd9',
      colorDark: '#8fb0ff',
      coverColor: '#3a6ff0',
    },
    {
      id: 'us',
      label: 'US',
      name: 'United States',
      inSentence: 'the US',
      focus: 'Humanoids, warehouse automation, delivery robots and robot investment.',
      intro: 'The US robot industry: humanoid start-ups, warehouse and fulfilment automation, delivery robots and the investment behind them.',
      color: '#7a44c9',
      colorDark: '#c4a3f5',
      coverColor: '#8a52de',
    },
    {
      id: 'china',
      label: 'China',
      name: 'China',
      inSentence: 'China',
      focus: 'Home and garden robot makers, service robots, humanoids and industrial robots.',
      intro: 'China’s robot companies in English: the makers of robot vacuums and lawn mowers, restaurant and delivery robots, humanoids and the industrial robot makers winning their home market.',
      color: '#d93f2b',
      colorDark: '#ff8a75',
      coverColor: '#e0482f',
    },
    {
      id: 'global',
      label: 'Global',
      name: 'Global',
      inSentence: 'around the world',
      focus: 'Product launches, trade, supply chains and technology trends.',
      intro: 'Cross-border coverage: product launches, trade disputes, components and supply chains, and our weekly roundup.',
      color: '#2a9d8f',
      colorDark: '#7fd6cb',
      global: true,
    },
  ],

  news: {
    categories: [
      { id: 'home', label: 'Home Robots', motif: 'cleaning' },
      { id: 'garden', label: 'Lawn & Garden', motif: 'mower' },
      { id: 'service', label: 'Service Robots', motif: 'products' },
      { id: 'logistics', label: 'Logistics & Delivery', motif: 'vehicle' },
      { id: 'industrial', label: 'Industrial Robots', motif: 'industry' },
      { id: 'humanoids', label: 'Humanoids & Embodied AI', motif: 'robotics' },
      { id: 'deals', label: 'Funding & Deals', motif: 'funding' },
      { id: 'policy', label: 'Policy & Trade', motif: 'policy' },
    ],
  },

  directory: {
    slug: 'robots',
    title: 'Robot Directory',
    navLabel: 'Robots',
    plural: 'robots',
    singular: 'robot',
    short: 'Robots',
    categoryNoun: '',
    finderTitle: 'Find a robot',
    discoverKicker: 'Robots for every job',
    pricing: {
      label: 'Price range',
      options: [
        { id: 'under-500', label: 'Under €500' },
        { id: '500-1500', label: '€500–1,500' },
        { id: 'over-1500', label: 'Over €1,500' },
        { id: 'on-request', label: 'On request (B2B)' },
      ],
    },
    platforms: {
      label: 'Used in',
      options: [
        { id: 'home-use', label: 'Homes' },
        { id: 'garden-use', label: 'Gardens' },
        { id: 'hospitality', label: 'Restaurants & hotels' },
        { id: 'retail-healthcare', label: 'Shops & hospitals' },
        { id: 'warehouses', label: 'Warehouses' },
        { id: 'factories', label: 'Factories' },
        { id: 'farms', label: 'Farms' },
        { id: 'building-sites', label: 'Building sites' },
        { id: 'offshore', label: 'Under water & offshore' },
        { id: 'research-education', label: 'Research & education' },
        { id: 'outdoor', label: 'Outdoors & public spaces' },
      ],
    },
    toggles: {},
    schemaType: 'SoftwareApplication',
    profileSuffix: 'Specs, price & alternatives',
    quickLinks: [
      { label: 'Robot vacuums', path: 'cleaning/', match: (d) => d.category === 'cleaning' },
      { label: 'Wire-free lawn mowers', path: 'lawn-garden/', match: (d) => d.category === 'lawn-garden' },
      { label: 'Restaurant robots', path: '?platform=hospitality', match: (d) => d.platforms.includes('hospitality') },
      { label: 'Humanoids from China', path: 'humanoid-robots/?region=china', match: (d) => d.category === 'humanoid-robots' && d.region === 'china' },
      { label: 'Factory robots', path: '?platform=factories', match: (d) => d.platforms.includes('factories') },
      { label: 'Under €500', path: '?pricing=under-500', match: (d) => d.pricing === 'under-500' },
    ],
    categories: [
      // Order: home → services → health → goods → factory → robot types → outdoor work → parts.
      // Based on the IFR application classes (World Robotics) and the types used by robot directories; see docs/editorial/robot.md.
      {
        id: 'cleaning',
        label: 'Cleaning Robots',
        short: 'Cleaning',
        intro: 'Robot vacuums and mops, window and pool robots, and commercial floor-cleaning robots.',
        icon: 'M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16z M12 8.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z M12 4v4.5',
        subcategories: [
          { id: 'robot-vacuums', label: 'Robot vacuums & mops', intro: 'Floor-cleaning robots for homes, with docks that empty, wash and dry.' },
          { id: 'window-pool', label: 'Window & pool robots', intro: 'Robots that clean windows, solar panels or swimming pools.' },
          { id: 'commercial-cleaning', label: 'Commercial cleaning', intro: 'Floor-scrubbing and cleaning robots for offices, shops, airports and factories.' },
          { id: 'disinfection', label: 'Disinfection robots', intro: 'Robots that disinfect rooms and surfaces with UV light or spray.' },
        ],
      },
      {
        id: 'lawn-garden',
        label: 'Lawn & Garden Robots',
        short: 'Garden',
        intro: 'Robotic lawn mowers, wire-free and wired, and other robots for gardens and grounds.',
        icon: 'M3 20h18 M5 20c1-4 2-6 3-6s1.5 2 2 6 M12 20c.5-5 1.5-8 3-8s2 3 3 8 M8 9h8l2 4H6z M9 13v2 M15 13v2',
      },
      {
        id: 'companion-robots',
        label: 'Companion & Educational Robots',
        short: 'Pets',
        intro: 'Robot pets, social robots and robots for learning and play.',
        icon: 'M12 20s-7-4.4-7-9.5A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.5C19 15.6 12 20 12 20z M12 8V4 M10.5 4h3',
        subcategories: [
          { id: 'robot-pets', label: 'Robot pets', intro: 'Animal-like robots that move, react and learn.' },
          { id: 'social-robots', label: 'Social & companion robots', intro: 'Robots made for conversation, company and care.' },
          { id: 'educational-robots', label: 'Educational robots', intro: 'Robots and kits for schools, universities and hobbyists.' },
        ],
      },
      {
        id: 'service-robots',
        label: 'Hospitality & Service Robots',
        short: 'Service',
        intro: 'Robots that serve, guide and assist in restaurants, hotels, shops and public buildings.',
        icon: 'M9 3h6v5H9z M12 8v3 M7 11h10v6H7z M9 17v4 M15 17v4 M4 13h3 M17 13h3',
        subcategories: [
          { id: 'serving-robots', label: 'Serving & indoor delivery', intro: 'Robots that carry dishes, linen or parcels inside restaurants, hotels and hospitals.' },
          { id: 'guide-reception', label: 'Guides, reception & telepresence', intro: 'Robots that greet, guide and inform visitors, or stand in for a remote person.' },
          { id: 'food-preparation', label: 'Cooking & drinks', intro: 'Robots that cook, fry, mix drinks or make coffee.' },
        ],
      },
      {
        id: 'medical-robots',
        label: 'Medical & Laboratory Robots',
        short: 'Medical',
        intro: 'Robots for surgery, rehabilitation, diagnostics and laboratory work.',
        icon: 'M5 5h14v14H5z M12 8.5v7 M8.5 12h7',
        subcategories: [
          { id: 'surgical-robots', label: 'Surgical robots', intro: 'Systems that a surgeon controls from a console for minimally invasive operations.' },
          { id: 'rehabilitation', label: 'Rehabilitation & therapy', intro: 'Robots that support movement training and therapy.' },
          { id: 'lab-automation', label: 'Laboratory & diagnostics', intro: 'Robots that handle samples, slides and instruments in laboratories.' },
        ],
      },
      {
        id: 'exoskeletons',
        label: 'Exoskeletons',
        short: 'Exosuits',
        intro: 'Wearable devices, powered or spring-driven, that support the body at work, in sport or in therapy.',
        icon: 'M12 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4z M9 9h6v5H9z M9 10H6v5 M15 10h3v5 M10 14l-1 7 M14 14l1 7 M7.5 18h3 M13.5 18h3',
        subcategories: [
          { id: 'work-exoskeletons', label: 'For work', intro: 'Support for lifting and overhead work in factories, logistics and trades.' },
          { id: 'outdoor-exoskeletons', label: 'For hiking & sport', intro: 'Powered walking support for private users.' },
          { id: 'medical-exoskeletons', label: 'For medical use', intro: 'Exoskeletons that help people stand and walk again.' },
        ],
      },
      {
        id: 'delivery',
        label: 'Delivery Robots',
        short: 'Delivery',
        intro: 'Pavement robots and autonomous delivery vehicles for the last mile.',
        icon: 'M4 8h12v8H4z M16 11h3l2 3v2h-5 M7 19a2 2 0 1 1 0-4 2 2 0 0 1 0 4z M17 19a2 2 0 1 1 0-4 2 2 0 0 1 0 4z',
        subcategories: [
          { id: 'sidewalk-robots', label: 'Pavement robots', intro: 'Small robots that bring food and groceries at walking pace.' },
          { id: 'delivery-vehicles', label: 'Autonomous delivery vehicles', intro: 'Driverless vans and pods for parcels and goods on the road.' },
        ],
      },
      {
        id: 'warehouse',
        label: 'Warehouse & Logistics Robots',
        short: 'Logistics',
        intro: 'Mobile robots, goods-to-person systems, picking robots and automated storage for warehouses.',
        icon: 'M3 21V8l9-5 9 5v13 M7 21v-8h10v8 M7 17h10',
        subcategories: [
          { id: 'mobile-robots', label: 'Mobile robots (AMR & AGV)', intro: 'Vehicles that move carts, shelves and pallets without a driver.' },
          { id: 'goods-to-person', label: 'Goods-to-person & storage', intro: 'Systems that bring totes or shelves to the person who picks.' },
          { id: 'picking-robots', label: 'Picking, sorting & unloading', intro: 'Robots that pick items, sort parcels, stack pallets or unload trucks.' },
        ],
      },
      {
        id: 'industrial-robots',
        label: 'Industrial Robots & Cobots',
        short: 'Industrial',
        intro: 'Robot arms for factories: collaborative robots, classic industrial robots and mobile manipulators.',
        icon: 'M4 21h8 M8 21v-5 M8 16l5-6 M13 10l5 2 M16 4l3 3-3 3 M13 10a1.5 1.5 0 1 1 0 .01',
        subcategories: [
          { id: 'cobots', label: 'Collaborative robots', intro: 'Robot arms that limit force and speed so that people can work next to them.' },
          { id: 'articulated-robots', label: 'Articulated robots', intro: 'Six-axis robots for welding, painting, handling and assembly.' },
          { id: 'scara-delta', label: 'SCARA & delta robots', intro: 'Very fast robots for assembly, picking and packing.' },
          { id: 'mobile-manipulators', label: 'Mobile manipulators', intro: 'Robot arms on a driving base.' },
        ],
      },
      {
        id: 'humanoid-robots',
        label: 'Humanoid Robots',
        short: 'Humanoid',
        intro: 'Humanoid and general-purpose robots for factories, logistics, research and homes.',
        icon: 'M12 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4z M8 9h8v6H8z M8 10l-3 4 M16 10l3 4 M10 15v6 M14 15v6',
        subcategories: [
          { id: 'walking-humanoids', label: 'Humanoids with legs', intro: 'Two-legged robots with arms and a torso.' },
          { id: 'wheeled-humanoids', label: 'Humanoids on wheels', intro: 'Robots with a human-like upper body on a wheeled base.' },
        ],
      },
      {
        id: 'legged-robots',
        label: 'Robot Dogs & Legged Robots',
        short: 'Robot dogs',
        intro: 'Four-legged robots for inspection, security, research and education.',
        icon: 'M5 10h12l2-3 M7 10l-2 7 M10 10l1 7 M14 10l-1 7 M17 10l2 7',
      },
      {
        id: 'inspection-security',
        label: 'Inspection, Security & Rescue',
        short: 'Security',
        intro: 'Robots that patrol sites, inspect plants and pipes, and help fire and rescue services.',
        icon: 'M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z M9 12l2 2 4-4',
        subcategories: [
          { id: 'security-patrol', label: 'Security patrol', intro: 'Robots that watch car parks, sites and buildings.' },
          { id: 'inspection-robots', label: 'Inspection & maintenance', intro: 'Crawlers and climbing robots for pipes, tanks and structures.' },
          { id: 'rescue-firefighting', label: 'Fire & rescue', intro: 'Robots for firefighting, disasters and hazardous places.' },
        ],
      },
      {
        id: 'agricultural-robots',
        label: 'Agricultural Robots',
        short: 'Farming',
        intro: 'Robots for fields, orchards, greenhouses and barns: sowing, weeding, harvesting, milking and feeding.',
        icon: 'M12 21V9 M12 13c-4 0-6-2-6-6 4 0 6 2 6 6z M12 10c0-4 2-6 6-6 0 4-2 6-6 6z M5 21h14',
        subcategories: [
          { id: 'field-robots', label: 'Field robots', intro: 'Robots that sow, weed, spray or harvest.' },
          { id: 'milking-livestock', label: 'Milking & livestock', intro: 'Robots that milk, feed and clean in the barn.' },
        ],
      },
      {
        id: 'construction-robots',
        label: 'Construction Robots',
        short: 'Building',
        intro: 'Robots that lay bricks, mark out floors, drill, 3D-print or demolish.',
        icon: 'M3 20h18 M4 15h7v5H4z M13 15h7v5h-7z M8.5 10h7v5h-7z M12 4v3 M9 7h6',
        subcategories: [
          { id: 'bricklaying-printing', label: 'Bricklaying & 3D printing', intro: 'Robots that build walls from bricks, blocks or concrete.' },
          { id: 'layout-finishing', label: 'Layout, drilling & finishing', intro: 'Robots that mark, drill, plaster or paint.' },
          { id: 'demolition', label: 'Demolition & earthworks', intro: 'Remote-controlled demolition robots and autonomous diggers.' },
        ],
      },
      {
        id: 'drones',
        label: 'Drones',
        short: 'Drones',
        intro: 'Professional drones for farming, inspection, surveying and delivery.',
        icon: 'M9 10h6v4H9z M9 10L6 7 M15 10l3-3 M9 14l-3 3 M15 14l3 3 M3 7h6 M15 7h6 M3 17h6 M15 17h6',
        subcategories: [
          { id: 'farm-drones', label: 'Agricultural drones', intro: 'Drones that spray, spread and carry on farms.' },
          { id: 'inspection-drones', label: 'Inspection & survey drones', intro: 'Drones that inspect plants, bridges and power lines, or map sites.' },
          { id: 'delivery-drones', label: 'Delivery drones', intro: 'Drones that carry medicine, meals or parcels.' },
        ],
      },
      {
        id: 'underwater-robots',
        label: 'Underwater & Marine Robots',
        short: 'Marine',
        intro: 'Remote-controlled and autonomous vehicles for inspection, research and work under water.',
        icon: 'M4 11h11a4 4 0 0 1 0 6H4z M4 11L2.5 9 M4 17l-1.5 2 M9 11V8h4v3 M15 14h.01 M3 4c1.5 1.3 3 1.3 4.5 0s3-1.3 4.5 0 3 1.3 4.5 0 3-1.3 4.5 0',
        subcategories: [
          { id: 'rov', label: 'Remote-controlled (ROV)', intro: 'Vehicles steered by a pilot through a cable.' },
          { id: 'auv', label: 'Autonomous (AUV & USV)', intro: 'Underwater and surface vehicles that follow a mission on their own.' },
        ],
      },
      {
        id: 'components',
        label: 'Robot Parts & Software',
        short: 'Parts',
        intro: 'Robot hands, grippers, actuators, sensors, controllers and the software that runs robots.',
        icon: 'M12 8.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z M12 3v3 M12 18v3 M3 12h3 M18 12h3 M5.6 5.6l2.1 2.1 M16.3 16.3l2.1 2.1 M5.6 18.4l2.1-2.1 M16.3 7.7l2.1-2.1',
        subcategories: [
          { id: 'robot-hands', label: 'Robot hands & grippers', intro: 'Hands with several fingers, grippers and tool changers.' },
          { id: 'actuators-sensors', label: 'Actuators & sensors', intro: 'Joint drives, reducers, lidar, cameras and force sensors.' },
          { id: 'controllers-software', label: 'Controllers & software', intro: 'Controllers, navigation, simulation and AI models for robots.' },
        ],
      },
    ],
  },
});
