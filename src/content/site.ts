// Single source of truth for shop details and page copy.
// Copy is adapted from the BiciWorks website brief (launch post and Rasmus's own words).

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

export const home = {
  intro:
    'A workshop for Girona’s riders. Road, gravel, MTB and beyond, whether it’s a quick fix or a full rebuild.',
  sections: [
    {
      href: '/workshop',
      title: 'Workshop',
      body: 'Service, tuning, repairs and upgrades.',
      image: img.truing,
      alt: 'Rasmus checking a wheel in the workshop',
    },
    {
      href: '/custom-bikes',
      title: 'Custom Bikes',
      body: 'World-class builds with Belle Cycles, ENVE and CeramicSpeed.',
      image: img.belleWall,
      alt: 'A white Belle Cycles custom build with ENVE wheels against a graffiti wall',
    },
    {
      href: '/social-rides',
      title: 'Social Rides',
      body: 'Monthly gravel and MTB rides to the brewery and back.',
      image: img.sundayRide,
      alt: 'Rasmus leading a group gravel ride',
    },
  ],
  rasmus: {
    title: 'Meet Rasmus',
    body:
      'I’ve been riding bikes since I was seven, starting with MTB and road. Originally from Denmark, I’ve been a pro mechanic since 2013 and have been living, working and riding in Girona for six years now.',
    quote:
      'Ultimately, I want to help keep riders riding. Whether that’s a quick fix, full service, upgraded parts, maintenance tips or even just route ideas.',
  },
};

export const workshop = {
  title: 'Workshop',
  intro:
    'Unbeatable workshop service for Girona’s cycling community. Road, gravel, MTB and beyond, whether it’s a quick fix or a full rebuild.',
  body:
    'Flawless enough for WorldTour pros, and welcoming to any rider and any bike, in a way that’s not intimidating in the slightest.',
  services: [
    'Service & tuning',
    'Repairs & quick fixes',
    'Full rebuilds',
    'Upgrades & parts',
    'Tyres, tubes, nutrition & ride essentials',
  ],
  book: 'Book your bike in via email or WhatsApp, or swing by the workshop any time.',
  gallery: [
    { source: img.truing, alt: 'Rasmus checking a wheel' },
    { source: img.wheel, alt: 'Rasmus looking through the rear wheel of a bike' },
    { source: img.rotor, alt: 'Rasmus fitting a disc rotor to an ENVE wheel' },
    { source: img.detail, alt: 'Close-up of Rasmus working on a Campagnolo crank' },
    { source: img.spin, alt: 'Rasmus spinning a wheel in the stand' },
    { source: img.cassette, alt: 'Close-up of a cassette' },
  ] satisfies GalleryImage[],
};

export const customBikes = {
  title: 'Custom Bikes',
  intro: 'World-class custom builds, one bike at a time. Quality, not volume.',
  body:
    'From the clean, classy look of a classic road bike to a techy MTB, or something super complex and unusual. Every custom build starts with a good cup of coffee.',
  partnersTitle: 'Built with',
  partners: ['Belle Cycles', 'ENVE', 'CeramicSpeed'],
  cta: 'Got a dream build brewing? Let’s talk it through.',
  gallery: [
    { source: img.belleWall, alt: 'White Belle Cycles road bike with ENVE wheels against a graffiti wall' },
    { source: img.belleFront, alt: 'ENVE stem and Chris King headset on a white Belle frame' },
    { source: img.colnago, alt: 'Colnago road bike with ENVE wheels in front of a patterned wall' },
    { source: img.belleDetail, alt: 'Belle Cycles DiscR frame details' },
    { source: img.mtb, alt: 'Rocky Mountain full-suspension MTB against a graffiti wall' },
    { source: img.shopfront, alt: 'A custom build in the BiciWorks shop window' },
  ] satisfies GalleryImage[],
};

export const socialRides = {
  title: 'Social Rides',
  intro: 'Once a month we ride out to Dos Kiwis Brewing in Rupià, and back.',
  body:
    'Gravel or MTB, all riders welcome. Every ride starts with a good cup of coffee and ends with a good craft beer.',
  // Add upcoming rides here, newest last. Leave empty to show the "ask us" note.
  upcoming: [] as { date: string; title: string; note?: string }[],
  noRides: 'Dates for the next ride go out on Instagram and WhatsApp. Message us to get on the list.',
  gallery: [
    { source: img.sundayRide, alt: 'Rasmus leading a group gravel ride' },
    { source: img.shadowRide, alt: 'Shadow of a rider on the road' },
    { source: img.coffee, alt: 'Black coffee being poured before a ride' },
  ] satisfies GalleryImage[],
};

export const contact = {
  title: 'Contact',
  intro: 'Book your bike in via email or WhatsApp, or swing by the workshop any time.',
  formTitle: 'Send a message',
};
