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
    categoryNoun: 'robots',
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
      { label: 'Under €500', path: '?pricing=under-500', match: (d) => d.pricing === 'under-500' },
    ],
    categories: [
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
        id: 'service-robots',
        label: 'Service Robots',
        short: 'Service',
        intro: 'Robots that serve, guide and assist in restaurants, hotels, shops and hospitals.',
        icon: 'M9 3h6v5H9z M12 8v3 M7 11h10v6H7z M9 17v4 M15 17v4 M4 13h3 M17 13h3',
      },
      {
        id: 'delivery',
        label: 'Delivery Robots',
        short: 'Delivery',
        intro: 'Sidewalk and indoor delivery robots and autonomous delivery vehicles.',
        icon: 'M4 8h12v8H4z M16 11h3l2 3v2h-5 M7 19a2 2 0 1 1 0-4 2 2 0 0 1 0 4z M17 19a2 2 0 1 1 0-4 2 2 0 0 1 0 4z',
      },
      {
        id: 'warehouse',
        label: 'Warehouse & Logistics',
        short: 'Logistics',
        intro: 'Mobile robots, goods-to-person systems, picking robots and automated storage for warehouses.',
        icon: 'M3 21V8l9-5 9 5v13 M7 21v-8h10v8 M7 17h10',
      },
      {
        id: 'industrial-robots',
        label: 'Industrial Robots & Cobots',
        short: 'Industrial',
        intro: 'Robot arms for factories: industrial robots, collaborative robots and their controllers.',
        icon: 'M4 21h8 M8 21v-5 M8 16l5-6 M13 10l5 2 M16 4l3 3-3 3 M13 10a1.5 1.5 0 1 1 0 .01',
      },
      {
        id: 'humanoid-robots',
        label: 'Humanoid Robots',
        short: 'Humanoids',
        intro: 'Humanoid and general-purpose robots for factories, logistics, research and homes.',
        icon: 'M12 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4z M8 9h8v6H8z M8 10l-3 4 M16 10l3 4 M10 15v6 M14 15v6',
      },
      {
        id: 'legged-robots',
        label: 'Legged Robots & Robot Dogs',
        short: 'Legged',
        intro: 'Quadruped robots for inspection, security, research and education.',
        icon: 'M5 10h12l2-3 M7 10l-2 7 M10 10l1 7 M14 10l-1 7 M17 10l2 7',
      },
      {
        id: 'components',
        label: 'Components & Software',
        short: 'Components',
        intro: 'Actuators, reducers, sensors, robot hands, controllers and the software that runs robots.',
        icon: 'M12 8.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z M12 3v3 M12 18v3 M3 12h3 M18 12h3 M5.6 5.6l2.1 2.1 M16.3 16.3l2.1 2.1 M5.6 18.4l2.1-2.1 M16.3 7.7l2.1-2.1',
      },
    ],
  },
});
