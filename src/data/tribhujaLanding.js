// Content for the SEO sub-page at /luxury-3bhk-4bhk-apartments-for-sale-kollur-tellapur-hyderabad/
// (moved from /tribhuja on 29 Dec 2026; vercel.json redirects the old URL).
//
// Plain JS (no JSX) so both the React page and the build-time prerender
// script (scripts/prerender-tribhuja.mjs) read the same source.
//
// Source of truth: the approved "Tribhuja Sub-Page Content" Google Doc.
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
    'Tribhuja by Zuari Gangothri is a premium residential community near ORR Exit 2 in Kollur, Hyderabad. It brings together contemporary architecture, spacious residences and lifestyle amenities, with convenient connectivity to the Financial District, Gachibowli and the western IT corridor.',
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
    'Kollur is emerging as a preferred residential destination thanks to its connectivity to major employment hubs, developing infrastructure and access to everyday social amenities, which continue to draw homebuyers exploring flats and apartments in Kollur.',
    'Its location near ORR Exit 2 offers convenient travel towards the Financial District, Gachibowli and other key parts of West Hyderabad.',
  ],
  advantage: {
    h3: 'Location Advantage',
    columns: ['Destination', 'Travel Estimate'],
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
    'For homebuyers comparing 3 BHK flats in Kollur, Tribhuja offers layouts that balance everyday functionality with contemporary design.',
    'For families who need more room, the 4 BHK apartments provide space for a home workspace, family activities and personal areas.',
    'If you are comparing 4 BHK flats, review the floor plans to find the configuration that suits your requirements.',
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
    'Today’s homebuyers look beyond the apartment itself, to spaces for fitness, recreation, leisure and social connection.',
    'Tribhuja brings together indoor and outdoor spaces designed for different lifestyle preferences.',
  ],
  groups: [
    {
      h3: 'Clubhouse & Indoor Amenities',
      items: ['1 lakh+ sq. ft. clubhouse', 'Indoor recreational facilities', 'Fitness and wellness spaces', 'Social and community spaces'],
      image: { src: '/assets/images/gym.jpg', alt: 'Fitness centre in the Tribhuja clubhouse' },
    },
    {
      h3: 'Outdoor Amenities',
      items: ['Landscaped open spaces', 'Outdoor recreation areas', 'Spaces for fitness and leisure', 'Dedicated family and children’s activity spaces'],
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
    'Designed by LAVA Architects, Tribhuja is planned around three ideas that shape everyday living:',
  ],
  principles: [
    { name: 'Prakash', text: 'Planning guided by the sun’s path to bring natural light into the homes.' },
    { name: 'Vayu', text: 'Orientation that encourages natural airflow and cross ventilation.' },
    { name: 'Sukoon', text: 'Privacy through thoughtful layouts and corner homes.' },
  ],
  image: '/assets/images/sky.jpeg',
  imageAlt: 'Tribhuja architecture by LAVA Architects, designed for light and air',
};

export const gallery = {
  h2: 'Gallery',
  paragraphs: ['A glimpse of the architecture, residences, clubhouse and lifestyle spaces at Tribhuja.'],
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
      a: 'Look at connectivity, surrounding infrastructure, construction quality, layout, ventilation, open spaces and everyday conveniences before deciding.',
    },
    {
      q: 'Is Kollur suitable for professionals working in the Financial District and Gachibowli?',
      a: 'Yes. Kollur’s location near ORR Exit 2 offers convenient access to the employment hubs of West Hyderabad, including the Financial District and Gachibowli.',
    },
    {
      q: 'What are the advantages of choosing a corner apartment?',
      a: 'Corner apartments have more external exposure, which can improve natural light, ventilation and privacy, depending on the layout and orientation.',
    },
    {
      q: 'Why are open spaces important in a high-rise residential community?',
      a: 'Open spaces give residents room for outdoor activity and relaxation, and make a high-rise community feel more spacious.',
    },
    {
      q: 'What should I look for when choosing 4 BHK flats for sale in Kollur?',
      a: 'Review bedroom sizes, living and dining areas, ventilation, storage, privacy and the overall floor plan.',
    },
    {
      q: 'What are the advantages of choosing a gated community in Kollur?',
      a: 'A gated community offers planned spaces, recreational facilities, landscaping and shared amenities for residents.',
    },
  ],
};

export const siteVisit = {
  h2: 'Book a Site Visit',
  paragraphs: [
    'Explore the 3 and 4 BHK residences at Tribhuja in person.',
    'Our team will share the latest floor plans, pricing and availability.',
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
