// Single source of truth for shop details and page copy.

import type { ImageSource } from 'expo-image';

export const shop = {
  name: 'BiciWorks',
  owner: 'Rasmus',
  city: 'Girona',
  hours: [
    { days: 'Monday–Friday', time: '9:00–17:00' },
    { days: 'Saturday', time: '10:00–13:00' },
    { days: 'Sunday', time: 'Closed' },
  ],
  hoursShort: 'Mon–Fri 9–17 · Sat 10–13',
  address: 'Carrer Gaspar i Casal, 2, 17001 Girona',
  // Numbers from the shop's public listings (Instagram / Google) and the brief.
  phoneDisplay: '+34 672 98 37 85',
  phoneLink: '+34672983785',
  whatsappNumber: '34672983785',
  email: 'biciworksgirona@gmail.com',
  instagram: 'https://www.instagram.com/biciworksgirona',
  instagramHandle: '@biciworksgirona',
  mapQuery: 'BiciWorks Girona, Carrer Gaspar i Casal 2, 17001 Girona',
  domain: 'biciworksgirona.com',
} as const;

export const links = {
  call: `tel:${shop.phoneLink}`,
  email: `mailto:${shop.email}`,
  // Vercel Function (api/contact.ts) that emails the shop inbox through Resend.
  formEndpoint: '/api/contact',
  whatsapp: (text?: string) =>
    `https://wa.me/${shop.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`,
  map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shop.mapQuery)}`,
  mapEmbed: `https://www.google.com/maps?q=${encodeURIComponent(shop.mapQuery)}&output=embed`,
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/workshop', label: 'Workshop' },
  { href: '/custom-bikes', label: 'Custom Bikes' },
  { href: '/social-rides', label: 'Social Rides' },
  { href: '/contact', label: 'Contact' },
] as const;

export type GalleryImage = { source: ImageSource | number; alt: string };

const img = {
  hero: require('../../assets/images/hero-rasmus.jpg'),
  truing: require('../../assets/images/ras-truing.jpg'),
  wheel: require('../../assets/images/ras-wheel.jpg'),
  detail: require('../../assets/images/ras-detail.jpg'),
  spin: require('../../assets/images/ras-spin.jpg'),
  rotor: require('../../assets/images/ras-rotor.jpg'),
  cassette: require('../../assets/images/cassette.jpg'),
  wrenching: require('../../assets/images/rasmus-wrenching.jpg'),
  coffee: require('../../assets/images/coffee-pour.jpg'),
  belleWall: require('../../assets/images/build-belle-wall.jpg'),
  belleFront: require('../../assets/images/build-belle-front.jpg'),
  belleDetail: require('../../assets/images/build-belle-detail.jpg'),
  colnago: require('../../assets/images/build-colnago.jpg'),
  mtb: require('../../assets/images/build-mtb.jpg'),
  shopfront: require('../../assets/images/shopfront.jpg'),
  shopfrontRasmus: require('../../assets/images/shopfront-rasmus.jpg'),
  sundayRide: require('../../assets/images/sunday-ride.jpg'),
  shadowRide: require('../../assets/images/shadow-ride.jpg'),
};
export const images = img;

// Copy follows "Rasmus Bike Shop Website Wireframe & Copy Specification" (Drive),
// mapped onto the brief's five pages.
export const statements = {
  customBuild: 'Every custom build starts with a good cup of coffee.',
  sundayRide: 'Every Sunday ride starts with a good cup of coffee.',
  sundaySession: 'Every Sunday session ends with a good craft beer!',
};

export const home = {
  hero:
    'I’m Rasmus, and this is where I spend most of my time building, fixing and fine-tuning bikes. Come by, tell me what you’ve got in mind and let’s figure it out over a coffee.',
  heroCta: 'Give me a call',
  heroSub: 'Or better yet, swing by the workshop. Coffee’s always on.',
  sections: [
    {
      href: '/workshop',
      title: 'Workshop',
      body: 'Building, fixing and fine-tuning bikes.',
      image: img.truing,
      alt: 'Rasmus checking a wheel in the workshop',
    },
    {
      href: '/custom-bikes',
      title: 'Custom Bikes',
      body: statements.customBuild,
      image: img.belleWall,
      alt: 'A white Belle Cycles custom build with ENVE wheels against a graffiti wall',
    },
    {
      href: '/social-rides',
      title: 'Social Rides',
      body: statements.sundayRide,
      image: img.sundayRide,
      alt: 'Rasmus leading a group gravel ride',
    },
  ],
  rasmus: {
    title: 'Meet Rasmus',
    headline: 'Professional mechanic since 2013. Danish roots, Girona workshop.',
    chapters: [
      {
        number: '01',
        title: 'The roots',
        meta: 'Denmark, 2013–present',
        body:
          'My name is Rasmus. I’ve been working with bikes professionally since 2013, but my relationship with cycling goes back much further. Growing up racing juniors in Denmark, I spent the warmer months on the road and the winters on the mountain bike. These days, when I’m not working at the shop, you’ll find me riding pretty much anything with two wheels.',
      },
      {
        number: '02',
        title: 'Girona & the shop',
        meta: '2019–present',
        body:
          'In 2019, I moved to Girona, a place that quickly became home. Eventually, I decided to turn a long-time dream into reality and open my own bike shop. A place where I could do what I love, work on all kinds of bikes and bring a little more of the cycling community together.',
      },
    ],
  },
};

export const workshop = {
  title: 'Workshop',
  intro: 'Building, fixing and fine-tuning bikes.',
  craftTitle: 'Variety, people & coffee',
  craft:
    'For me, one of the best things about being a bike mechanic is the variety. I enjoy getting stuck into a challenging build just as much as finding a creative solution to a tricky mechanical problem. No two projects are quite the same, and that’s exactly how I like it. But just as important as the bikes are the people behind them. I love getting to know my customers, catching up with familiar faces and meeting new ones.',
  vibe:
    'I wanted the shop to be more than just a workshop. Somewhere you can bring your bike, ask questions, share a coffee or simply drop by for a chat. And speaking of coffee, every custom build starts with one. Always served black, of course. I’m from Jutland, after all.',
  closing:
    'Whether you’ve got a tricky bike problem, an idea for a custom build or just fancy a chat, you’re always welcome to stop by.',
  gallery: [
    { source: img.truing, alt: 'Rasmus checking a wheel' },
    { source: img.wheel, alt: 'Rasmus looking through the rear wheel of a bike' },
    { source: img.rotor, alt: 'Rasmus fitting a disc rotor to an ENVE wheel' },
    { source: img.detail, alt: 'Close-up of Rasmus working on a Campagnolo crank' },
    { source: img.spin, alt: 'Rasmus spinning a wheel in the stand' },
    { source: img.coffee, alt: 'Black coffee being poured in the workshop' },
  ] satisfies GalleryImage[],
};

export const customBikes = {
  title: 'Custom Bikes',
  intro: statements.customBuild,
  body:
    'I enjoy getting stuck into a challenging build. No two projects are quite the same, and that’s exactly how I like it.',
  cta: 'Whether you’ve got your new dream-build brewing or just want to bounce an idea around, I’m always up for a chat.',
  gallery: [
    { source: img.belleWall, alt: 'White Belle Cycles road bike with ENVE wheels against a graffiti wall' },
    { source: img.belleFront, alt: 'ENVE stem and Chris King headset on a white Belle frame' },
    { source: img.colnago, alt: 'Colnago road bike with ENVE wheels in front of a patterned wall' },
    { source: img.belleDetail, alt: 'Belle Cycles DiscR frame details' },
    { source: img.mtb, alt: 'Rocky Mountain full-suspension MTB against a graffiti wall' },
    { source: img.cassette, alt: 'Close-up of a cassette' },
  ] satisfies GalleryImage[],
};

export const socialRides = {
  title: 'Social Rides',
  intro: statements.sundayRide,
  body: statements.sundaySession,
  // Add upcoming rides here, newest last. Leave empty to show the "ask us" note.
  upcoming: [] as { date: string; title: string; note?: string }[],
  gallery: [
    { source: img.sundayRide, alt: 'Rasmus leading a group gravel ride' },
    { source: img.shadowRide, alt: 'Shadow of a rider on the road' },
    { source: img.shopfrontRasmus, alt: 'Rasmus sitting outside the BiciWorks shop window' },
  ] satisfies GalleryImage[],
};

export const contact = {
  title: 'Get in touch',
  intro:
    'Whether you’ve got your new dream-build brewing, a bike that’s giving you trouble or just want to bounce an idea around, I’m always up for a chat.',
  detailsTitle: 'Drop by or reach out',
  details:
    'Rain or shine, I’m in the shop from 9–5. Coffee’s on, so swing by for a chat. Not in Girona? Give me a call or drop me a message on WhatsApp.',
  formTitle: 'Send a message',
  formIntro:
    'Tell me a little about what you’re looking for, what kind of riding you do or what you’ve got in mind. We can take it from there and figure things out together. I love talking bikes, sharing ideas and finding solutions to whatever comes through the workshop door.',
};
