import services from './services.json';
import portfolio from './portfolio.json';
import testimonials from './testimonials.json';

export const siteConfig = {
  brand: {
    nameDevanagari: 'कलार्थ',
    nameEnglish: 'Kalaarth',
    tagline: 'Video Editor | Cinematographer | Designer',
    logoSubline: 'SEEING THE UNSEEN | TELLING THE UNTOLD',
    hindiLine: 'आपकी ब्रांड की कहानी, हमारी नज़र से',
    location: 'Mumbai, Maharashtra • Serving Brands Across India',
    logoImage: '/assets/img/kalaarth-logo.jpg',
    showreelVideo: '/assets/video/showreel.webm',
    showreelVideoMp4: '/assets/video/showreel.mp4',
    showreelPoster: '/assets/img/poster-showreel.svg',
  },

  contact: {
    email: 'thekalaarth@gmail.com',
    phones: [
      {
        id: 'primary',
        label: 'Studio Desk (Primary)',
        display: '+91 8080484908',
        tel: '+918080484908',
        wa: '918080484908',
      },
      {
        id: 'secondary',
        label: 'Production & Post',
        display: '+91 8591996352',
        tel: '+918591996352',
        wa: '918591996352',
      },
    ],
    defaultWhatsAppMessage: "Hi, I'd like to discuss a project with Kalaarth.",
  },

  socials: [
    { name: 'Instagram', handle: '@thekalaarth', url: 'https://instagram.com/thekalaarth' },
    { name: 'YouTube', handle: 'Kalaarth Studio', url: 'https://youtube.com/@thekalaarth' },
    { name: 'Facebook', handle: 'Kalaarth', url: 'https://facebook.com/thekalaarth' },
    { name: 'LinkedIn', handle: 'Kalaarth Agency', url: 'https://linkedin.com/company/kalaarth' },
  ],

  // Optional external lead backup (Google Apps Script / Formspree / EmailJS)
  leadBackup: {
    googleSheetsWebhookUrl: '', // Paste Google Apps Script Web App URL
    formspreeEndpoint: '', // e.g. 'https://formspree.io/f/xxxxxxx'
    emailjs: {
      serviceId: '',
      templateId: '',
      publicKey: '',
    },
  },

  hero: {
    headline: "We turn brands into stories people can't scroll past.",
    subtext: 'Video Editing • Cinematography • Design • Performance Content',
    trustStats: [
      { value: 50, suffix: '+', label: 'Brands Scaled' },
      { value: 500, suffix: '+', label: 'Reels & Films Cut' },
      { value: 10, suffix: 'M+', label: 'Organic & Ad Views' },
    ],
  },

  marqueeItems: [
    'REELS',
    'FILMS',
    'PRODUCT SHOOTS',
    'BRANDING',
    'ADS',
    'COLOR GRADING',
    'SEO & LANDING PAGES',
    'UGC',
  ],

  services,
  portfolio,
  testimonials,

  mockupDevices: [
    {
      id: 'iphone-reel',
      badge: 'Reel • 9:16',
      device: 'iPhone 15 Pro',
      title: 'Instagram Reels Engine',
      caption: 'High-retention hooks, foley SFX & scroll-stopping pacing.',
      handle: '@vedabrews.in',
      audio: 'Kalaarth Original Mix • 128 BPM',
      likes: '48.2K',
      comments: '1,240',
      video: '/assets/video/reel-1.webm',
      videoMp4: '/assets/video/reel-1.mp4',
      poster: '/assets/img/poster-chai.svg',
      aspect: '9/16',
    },
    {
      id: 'android-short',
      badge: 'Shorts • 9:16',
      device: 'Pixel / Galaxy',
      title: 'YouTube Shorts & UGC',
      caption: 'Built for discovery feeds and thumb-zone tap conversions.',
      handle: '@nourishdaily',
      audio: 'Creator Hook #03 — Tested 4.6x ROAS',
      likes: '91K',
      comments: '860',
      video: '/assets/video/ads-1.webm',
      videoMp4: '/assets/video/ads-1.mp4',
      poster: '/assets/img/poster-ads.svg',
      aspect: '9/16',
    },
    {
      id: 'laptop-youtube',
      badge: 'YouTube • 16:9',
      device: 'Studio Display',
      title: 'Brand Films & Founder Docs',
      caption: '4K cinema grade, crisp dialogue mix & narrative retention.',
      handle: 'Aurelia Looms Official',
      views: '412K views • 4:18',
      video: '/assets/video/film-1.webm',
      videoMp4: '/assets/video/film-1.mp4',
      poster: '/assets/img/poster-loom.svg',
      aspect: '16/9',
    },
    {
      id: 'feed-carousel',
      badge: 'Feed • 4:5 & 1:1',
      device: 'Tablet / IG Grid',
      title: 'Feed Carousels & Packaging',
      caption: 'Swipeable editorial layouts, posters & retail product boxes.',
      handle: '@bombayroasters',
      slides: [
        { title: 'Tin Packaging Dieline', stat: 'Batch 01 Sold Out', poster: '/assets/img/poster-coffee.svg' },
        { title: 'Terracotta Serum PDP', stat: '+62% Conversion', poster: '/assets/img/poster-skincare.svg' },
        { title: 'Street Drop Poster', stat: '940K Reach', poster: '/assets/img/poster-sneaker.svg' },
      ],
      video: '/assets/video/product-1.webm',
      videoMp4: '/assets/video/product-1.mp4',
      poster: '/assets/img/poster-skincare.svg',
      aspect: '4/5',
    },
    {
      id: 'cinema-tv',
      badge: 'Cinema • 21:9',
      device: 'Theater Screen',
      title: 'Commercials & FPV Aerials',
      caption: 'Widescreen anamorphic storytelling for launches & hospitality.',
      handle: 'Sahyadri Retreats Film',
      video: '/assets/video/drone-1.webm',
      videoMp4: '/assets/video/drone-1.mp4',
      poster: '/assets/img/poster-villa.svg',
      aspect: '21/9',
    },
  ],

  beforeAfter: [
    {
      id: 'color-grade',
      title: 'LOG Raw Footage → Cinema Color Grade & Motion',
      subtitle: 'DaVinci Resolve film print emulation, halation, skin-tone balance & punchy contrast.',
      beforeLabel: 'RAW S-LOG3',
      afterLabel: 'KALAARTH GRADE',
      beforeImage: '/assets/img/ba-footage-before.svg',
      afterImage: '/assets/img/ba-footage-after.svg',
    },
    {
      id: 'product-retouch',
      title: 'Raw Tabletop Shot → Editorial Packshot',
      subtitle: 'Specular clean-up, tactile shadow sculpting, dust removal & label pop.',
      beforeLabel: 'RAW STUDIO',
      afterLabel: 'RETOUCHED HERO',
      beforeImage: '/assets/img/ba-product-before.svg',
      afterImage: '/assets/img/ba-product-after.svg',
    },
  ],

  processSteps: [
    {
      frame: '01A',
      title: 'Concept',
      micro: 'Roll Camera',
      detail: 'Audience audit, hook angles & creative direction tailored to your category.',
    },
    {
      frame: '02A',
      title: 'Script & Storyboard',
      micro: 'Scene Breakdown',
      detail: 'Beat-by-beat shot lists, visual references & conversion copy before shoot day.',
    },
    {
      frame: '03A',
      title: 'Shoot',
      micro: 'Lights. Camera.',
      detail: '4K cinema rigs, macro product lighting, FPV drones & crisp location audio.',
    },
    {
      frame: '04A',
      title: 'Edit & Grade',
      micro: 'Cut. Print.',
      detail: 'Rhythmic pacing, DaVinci color grade, custom SFX & animated Devanagari/English captions.',
    },
    {
      frame: '05A',
      title: 'Deliver',
      micro: 'Master Export',
      detail: '9:16, 4:5, and 16:9 exports delivered via organized cloud folders within 48-72 hrs.',
    },
    {
      frame: '06A',
      title: 'Scale with Ads',
      micro: 'Growth Loop',
      detail: 'Test 3 hooks per winner, plug into Meta/Google funnels & compound your ROAS.',
    },
  ],

  resultsSection: {
    counters: [
      { value: 50, suffix: '+', label: 'D2C & Local Brands' },
      { value: 500, suffix: '+', label: 'Videos Shipped' },
      { value: 10, suffix: 'M+', label: 'Total Views Generated' },
      { value: 48, suffix: 'h', label: 'Avg. Edit Turnaround' },
    ],
    caseStudies: [
      {
        brand: 'Mitti Botanics',
        niche: 'D2C Skincare',
        before: '1.4% PDP Conv. • 12K Reach/mo',
        after: '2.3% PDP Conv. • 280K Reach/mo',
        lift: '+62% Sales Lift',
      },
      {
        brand: 'NourishDaily',
        niche: 'Wellness Supplements',
        before: '1.9x ROAS • Static Ads Only',
        after: '4.6x ROAS • 3-Hook Video Sprints',
        lift: '+142% ROAS',
      },
      {
        brand: 'Sahyadri Retreats',
        niche: 'Boutique Hospitality',
        before: '38% Direct Bookings',
        after: '92% Weekend Occupancy',
        lift: '310+ WA Leads',
      },
    ],
    sellingPoints: [
      {
        title: 'Fast Turnaround',
        desc: '48-72 hour edit delivery so you never miss a cultural moment or launch window.',
      },
      {
        title: 'Full In-House Production',
        desc: 'Scripting, shooting, editing, design, and ads under one roof—zero agency handoff lag.',
      },
      {
        title: 'Data-Driven Content',
        desc: 'Every hook, thumbnail, and cut is informed by retention graphs and ROAS metrics.',
      },
      {
        title: 'Affordable Packages',
        desc: 'Transparent monthly retainers built for Indian startups, D2C brands, and creators.',
      },
      {
        title: 'Dedicated Manager',
        desc: 'Direct WhatsApp pod with your creative producer—no ticket portals or waiting days.',
      },
      {
        title: 'Unlimited Revisions*',
        desc: 'Iterative polish rounds until the pacing, grade, and story feel unmistakably right.',
      },
    ],
  },

  packages: [
    {
      id: 'starter',
      name: 'Starter Reel Engine',
      badge: 'Best for Creators & Boutiques',
      price: '₹24,999',
      period: '/month',
      summary: 'Consistent short-form presence without lifting an editing timeline.',
      features: [
        '8 Edited Reels / Shorts (9:16)',
        'Hook Scripting & Caption Design',
        'DaVinci Color Grade & SFX',
        '4 Branded Cover Thumbnails',
        '48-Hour Turnaround',
      ],
      highlight: false,
    },
    {
      id: 'growth',
      name: 'Growth Content Studio',
      badge: 'Most Popular • D2C Favorite',
      price: '₹49,999',
      period: '/month',
      summary: 'Full shoot + edit + design engine to scale organic reach and ad creatives.',
      features: [
        '15 Reels / Performance Ad Cuts',
        '1 Full Shoot Day (Mumbai / Studio)',
        '10 Product Packshots + Retouching',
        '6 IG Carousels / Graphic Designs',
        '3-Hook A/B Ad Variants Included',
        'Dedicated WhatsApp Producer',
      ],
      highlight: true,
    },
    {
      id: 'premium',
      name: 'Scale & Performance Partner',
      badge: 'End-to-End Agency Pod',
      price: 'Custom',
      period: 'Retainer',
      summary: 'Your outsourced creative + performance marketing department.',
      features: [
        '24+ Reels, Brand Film & UGC Assets',
        '2 Shoot Days + Drone / Multi-Cam',
        'Full Social Media Calendar & Posting',
        'Meta & Google Ads Funnel Management',
        'SEO Landing Page Optimization',
        'Priority 24-Hour Post-Production',
      ],
      highlight: false,
    },
  ],

  clientLogos: [
    'VEDA BREWS',
    'MITTI BOTANICS',
    'AURELIA LOOMS',
    'NOURISH DAILY',
    'BOMBAY ROASTERS',
    'SAHYADRI RETREATS',
    'GULLY KICKS',
    'PEAK VENTURE',
    'KALA STUDIO',
    'MONSOON CRAFT',
  ],

  faqs: [
    {
      q: 'How does pricing work—monthly retainers or one-off shoots?',
      a: 'Both! You can start with a one-off brand film, product shoot, or edit sprint, or lock in a monthly Starter / Growth retainer for predictable weekly output and lower per-asset costs.',
    },
    {
      q: 'How fast is your turnaround time?',
      a: 'Post-production edits arrive within 48–72 hours after receiving footage or wrapping a shoot. Performance ad variants and urgent launch reels can be expedited within 24 hours.',
    },
    {
      q: 'Do you travel outside Mumbai for shoots?',
      a: 'Yes! Our crew shoots across India—Pune, Goa, Delhi NCR, Bengaluru, Jaipur, Udaipur, and beyond. For remote brands, you can also ship products straight to our Mumbai studio.',
    },
    {
      q: 'How many revisions are included?',
      a: 'Our monthly retainers include unlimited reasonable revisions on pacing, text, music, and color until you are thrilled with the final cut. Major reshoots are quoted separately.',
    },
    {
      q: 'Do we get full usage and raw footage rights?',
      a: '100% yes. Every exported video, design file, and licensed audio track belongs to your brand for organic and paid ads. Raw camera files can also be shared on request via cloud drive or SSD.',
    },
  ],

  formOptions: {
    services: [
      'Reels',
      'Film',
      'Product Shoot',
      'Design',
      'Ads',
      'SEO',
      'Full Package',
    ],
    budgets: [
      'Under ₹25k',
      '₹25k – ₹50k',
      '₹50k – ₹1L',
      '₹1L+ / Retainer',
    ],
  },
};
