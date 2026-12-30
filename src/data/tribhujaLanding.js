// Content for the SEO sub-page at /luxury-3bhk-4bhk-apartments-for-sale-kollur-tellapur-hyderabad/
// (moved from /tribhuja on 29 Dec 2026; vercel.json redirects the old URL).
//
// Plain JS (no JSX) so both the React page and the build-time prerender
// script (scripts/prerender-tribhuja.mjs) read the same source.
//
// Source of truth: the approved "Tribhuja Sub-Page Content" Google Doc
// (keyword-optimised copy supplied 30 Dec 2026).
// Edit copy here; the page and the static HTML pick it up on the next build.

export const SITE_URL = 'https://www.tribhujalife.com';
// Trailing slash is intentional: it matches the approved canonical URL.
export const PAGE_PATH = '/luxury-3bhk-4bhk-apartments-for-sale-kollur-tellapur-hyderabad/';
export const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

export const meta = {
  title: 'Luxury 3 & 4BHK Apartments in Kollur Near Tellapur | Tribhuja Life',
  description:
    'Discover premium luxury 3BHK and 4BHK apartments in Kollur near Tellapur, Hyderabad, at Tribhuja Life, with spacious layouts, 50+ amenities, and ORR connectivity.',
  keywords:
    'apartments in Kollur, premium apartments in Kollur, luxury flats in Kollur, 3 BHK flats in Kollur, 4 BHK flats for sale in Kollur, gated communities in Kollur, flats in Kollur Hyderabad, Tribhuja Kollur, Zuari Gangothri Tribhuja',
  image: `${SITE_URL}/assets/images/high.jpeg`,
  imageAlt: 'Tribhuja towers in Kollur, Hyderabad, near ORR Exit 2',
};

export const hero = {
  h1: 'Premium 3 & 4 BHK Apartments in Kollur, Hyderabad',
  intro: [
    "Discover thoughtfully designed premium apartments in Kollur, Hyderabad at Tribhuja by Zuari Gangothri. Located near ORR Exit 2, this residential community brings together contemporary architecture, spacious residences and lifestyle amenities. With connectivity to the Financial District, Gachibowli and Hyderabad's western IT corridor, Tribhuja offers a well-connected address for homebuyers exploring luxury flats for sale in Hyderabad. Homebuyers exploring luxury apartments in Kollur can discover thoughtfully planned 3 and 4 BHK residences at Tribhuja.",
  ],
  rera: {
    label: 'TG RERA Registration Nos.:',
    numbers: ['P01100010650', 'P01100010651', 'P01100010652'],
  },
  image: '/assets/images/high.jpeg',
  imageAlt: 'Tribhuja high-rise towers at Kollur, Hyderabad',
};

export const highlights = {
  h2: 'Project Highlights',
  items: [
    { value: '9.16', label: 'Acres Development' },
    { value: '9', label: 'High-Rise Towers' },
    { value: '1,730', label: 'Residences' },
    { value: 'G+37', label: 'Tower Configuration' },
    { value: '78%', label: 'Corner Homes' },
    { value: '72%', label: 'Open Spaces' },
    { value: '1 Lakh+', label: 'Sq. Ft. Clubhouse' },
    { value: '55+', label: 'Lifestyle Amenities' },
  ],
};

export const whyKollur = {
  eyebrow: 'Why Choose Kollur?',
  h2: 'A Growing Residential Destination in West Hyderabad',
  paragraphs: [
    'Kollur is gaining prominence as a residential destination due to its connectivity to major employment hubs, developing infrastructure and access to established social amenities. These advantages are attracting homebuyers exploring flats for sale in Kollur and apartments for sale in Kollur. With growing residential demand, Kollur flats for sale are attracting homebuyers looking for well-connected addresses in West Hyderabad.',
    'Its proximity to ORR Exit 2 makes commuting towards the Financial District, Gachibowli and other parts of West Hyderabad convenient.',
  ],
  advantage: {
    // The approved copy presents this as a table headed "Location Advantage | Travel Estimate".
    h3: null,
    columns: ['Location Advantage', 'Travel Estimate'],
    rows: [
      ['ORR Exit 2', '2 mins'],
      ['23 km Solar Cycling Track', '2 mins'],
      ['Financial District', '10 mins'],
      ['Lingampally Railway Station', '15 mins'],
      ['Gachibowli', '20 mins'],
      ['HITEC City', '25 mins'],
      ['Rajiv Gandhi International Airport', '25 mins'],
    ],
  },
  image: '/assets/images/two-towers.jpeg',
  imageAlt: 'Sky terrace at Tribhuja overlooking Kollur, West Hyderabad',
};

export const nearby = {
  eyebrow: 'Nearby Social Infrastructure',
  h2: 'Everything You Need, Within Convenient Reach',
  groups: [
    {
      h3: 'Educational Institutions',
      items: [
        ['The Gaudium International School', '10 mins'],
        ['Birla Open Minds International School', '12 mins'],
        ['ISB Hyderabad', '25 mins'],
      ],
    },
    {
      h3: 'Hospitals & Healthcare',
      items: [
        ['Continental Hospitals', '15 mins'],
        ['CARE Hospitals, Gachibowli', '20 mins'],
        ['AIG Hospitals', '25 mins'],
      ],
    },
    {
      h3: 'Shopping & Entertainment',
      items: [
        ['Sarath City Capital Mall', '25 mins'],
        ['Inorbit Mall', '30 mins'],
        ['IKEA', '30 mins'],
      ],
    },
    {
      h3: 'Parks & Recreation',
      items: [['23 km Solar-Covered Cycling Track', '2 mins']],
    },
  ],
};

export const residences = {
  eyebrow: 'Luxury 3 & 4 BHK Residences',
  h2: 'Explore Spacious 3 & 4 BHK Apartments in Kollur',
  paragraphs: [
    'Those exploring 3 BHK apartments in Kollur or comparing 3 BHK luxury flats for sale in Kollur can discover layouts that balance everyday functionality with contemporary design. Those searching for 3 BHK flats for sale in Kollur can also explore spacious residences designed for contemporary family living.',
    'For families looking for additional space, Tribhuja also offers 4 BHK luxury apartments in Kollur. These residences provide greater flexibility for dedicated workspaces, family activities and personal spaces.',
    'If you are comparing 4 BHK flats for sale in Kollur, explore the available floor plans to understand the layouts and find a configuration that suits your requirements.',
  ],
  configLabel: 'Available Configurations:',
  configValue: '3 & 4 BHK | 1,679 to 3,126 sq. ft.',
  primaryCta: 'Show Floor Plans',
  secondaryCta: 'Get Floor Plans & Pricing',
  images: [
    { src: '/assets/images/livingarea.jpg', alt: 'Living area of a 3 BHK apartment at Tribhuja, Kollur', w: 1920, h: 1081 },
    { src: '/assets/images/bedroom.jpg', alt: 'Bedroom in a 4 BHK flat at Tribhuja, Kollur', w: 1920, h: 1081 },
  ],
};

export const amenities = {
  eyebrow: 'Amenities & Gated Community',
  h2: 'Experience Lifestyle Living at One of the Premium Gated Communities in Kollur',
  paragraphs: [
    'When exploring gated communities in Kollur, homebuyers often look beyond the apartment itself. Access to fitness, recreation, leisure and social spaces plays an important role in choosing a residential community.',
    'Tribhuja brings together dedicated indoor and outdoor spaces designed to support different lifestyle preferences.',
  ],
  groups: [
    {
      h3: 'Clubhouse & Indoor Amenities',
      items: ['1 lakh+ sq. ft. clubhouse', 'Indoor recreational facilities', 'Fitness and wellness spaces', 'Social and community spaces'],
      image: { src: '/assets/images/gym.jpg', alt: 'Fitness centre in the Tribhuja clubhouse' },
    },
    {
      h3: 'Outdoor Amenities',
      items: ['Landscaped open spaces', 'Outdoor recreation areas', 'Spaces for fitness and leisure', "Dedicated family and children's activity spaces"],
      image: { src: '/assets/images/The-pool.png', alt: 'Swimming pool and landscaped outdoor amenities at Tribhuja' },
    },
    {
      h3: 'Community Features',
      items: ['72% open spaces', '55+ lifestyle amenities', 'Nine high-rise residential towers', 'Thoughtfully planned pedestrian and recreational spaces'],
      image: { src: '/assets/images/garden.png', alt: 'Landscaped gardens in the Tribhuja gated community, Kollur' },
    },
  ],
};

export const architecture = {
  eyebrow: 'Architecture & Design',
  h2: 'More Light. More Air. More Privacy.',
  paragraphs: [
    'Designed by LAVA Architects, Tribhuja follows a residential planning philosophy centred around three essentials.',
  ],
  principles: [
    { name: 'Prakash', text: "Planning that considers the sun's path to bring natural light into homes." },
    { name: 'Vayu', text: 'Architectural orientation that encourages natural airflow.' },
    { name: 'Sukoon', text: 'Greater residential privacy through thoughtful layouts and corner home planning.' },
  ],
  image: '/assets/images/sky.jpeg',
  imageAlt: 'Tribhuja architecture by LAVA Architects, designed for light and air',
};

export const gallery = {
  h2: 'Gallery',
  paragraphs: ['Explore the architecture, residences, clubhouse and lifestyle spaces at Tribhuja.'],
  images: [
    { src: '/assets/images/arrival.jpeg', alt: 'Arrival plaza at Tribhuja, Kollur', w: 1918, h: 883 },
    { src: '/assets/images/lobby.png', alt: 'Double-height entrance lobby at Tribhuja', w: 1919, h: 883 },
    { src: '/assets/images/Terrace-pool.jpeg', alt: 'Terrace pool overlooking Kollur', w: 1920, h: 1080 },
    { src: '/assets/images/common.jpg', alt: 'Common lounge in the Tribhuja clubhouse', w: 1920, h: 1081 },
    { src: '/assets/images/co-working.jpeg', alt: 'Co-working space at Tribhuja', w: 1920, h: 1072 },
    { src: '/assets/images/terrace.png', alt: 'Landscaped terrace at Tribhuja', w: 1915, h: 884 },
  ],
};

export const locationMap = {
  h2: 'Location Map',
  caption: 'Tribhuja, Kollur, near ORR Exit 2, Financial District and Gachibowli',
  embedSrc: 'https://www.google.com/maps?q=Zuari%20Gangothri%20Tribhuja%20Kollur%20Hyderabad&output=embed',
  directionsUrl: 'https://maps.app.goo.gl/9kwAoTL4nwB2uPcA8',
  directionsLabel: 'Get Directions',
  image: '/assets/images/location.png',
  imageAlt: 'Neighbourhood map of Kollur showing Tribhuja, ORR, Financial District and Gachibowli',
};

export const faqs = {
  h2: 'FAQs',
  items: [
    {
      q: 'What should I consider before buying an apartment in Kollur?',
      a: "Consider the location's connectivity, surrounding infrastructure, construction quality, apartment layout, ventilation, open spaces and access to everyday conveniences before making a decision.",
    },
    {
      q: 'Is Kollur suitable for professionals working in the Financial District and Gachibowli?',
      a: "Yes. Kollur's access to ORR Exit 2 makes it a convenient residential option for professionals commuting to major employment hubs across West Hyderabad.",
    },
    {
      q: 'What are the advantages of choosing a corner apartment?',
      a: 'Corner apartments generally offer additional external exposure, which can support better natural light, ventilation and privacy, depending on the layout and orientation.',
    },
    {
      q: 'Why are open spaces important in a high-rise residential community?',
      a: 'Open spaces provide room for outdoor activities, recreation and relaxation while creating a more spacious residential environment.',
    },
    {
      q: 'What should I look for when choosing 4 BHK flats for sale in Kollur?',
      a: "Consider bedroom dimensions, living and dining areas, ventilation, storage, privacy and the overall layout. Reviewing the floor plan can help you understand how effectively the available space meets your family's requirements.",
    },
    {
      q: 'What are the advantages of choosing a gated community in Kollur?',
      a: 'Gated communities bring residential spaces, recreational facilities, landscaped areas and shared amenities within a planned environment. This offers residents convenient access to several everyday lifestyle facilities.',
    },
  ],
};

export const siteVisit = {
  h2: 'Book a Site Visit',
  paragraphs: [
    'Explore premium 3 and 4 BHK residences at Tribhuja by Zuari Gangothri, Kollur.',
    'Get the latest floor plans, pricing and availability.',
  ],
  fields: { name: 'Full Name', phone: 'Phone Number', when: 'Preferred Site Visit Date & Time' },
  submit: 'Book Your Site Visit',
};

// Internal links shown near the end of the page.
export const relatedLinks = {
  h2: 'Explore More',
  links: [
    { href: '/', label: 'Tribhuja Life home' },
    { href: '/blog/flats-for-sale-in-kollur-complete-buyer-guide-2026', label: 'Flats for sale in Kollur: complete buyer guide' },
    { href: '/blog/best-3-4-bhk-flats-in-west-hyderabad-why-it-stands-out', label: 'Best 3 & 4 BHK flats in West Hyderabad' },
    { href: '/blog/gated-communities-vs-apartments-in-kollur-which-is-better', label: 'Gated communities vs apartments in Kollur' },
    { href: '/blog/why-kollur-is-hyderabad-next-residential-hotspot', label: 'Why Kollur is Hyderabad’s next residential hotspot' },
    { href: '/contact', label: 'Contact the Tribhuja team' },
  ],
};
