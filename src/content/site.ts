// Single source of truth for shop details and page copy.
// Copy comes from "Rasmus Bike Shop Website Wireframe & Copy Specification".
// TODO markers are details still needed from the shop.

export const shop = {
  name: 'Biciworks',
  owner: 'Rasmus',
  city: 'Girona',
  hours: '9–5',
  hoursLong: 'Mon–Fri 9–5, rain or shine',
  address: 'Carrer Gaspar i Casal, 2, 17001 Girona',
  // Numbers from the shop's public listings (Instagram / Google).
  phoneDisplay: '+34 672 98 37 85',
  phoneLink: '+34672983785',
  whatsappNumber: '34672983785',
  email: 'biciworksgirona@gmail.com',
  instagram: 'https://www.instagram.com/biciworksgirona',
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

export const statements = {
  customBuild: 'Every custom build starts with a good cup of coffee.',
  sundayRide: 'Every Sunday ride starts with a good cup of coffee.',
  sundaySession: 'Every Sunday session ends with a good craft beer!',
};

export const home = {
  hero:
    "I'm Rasmus, and this is where I spend most of my time building, fixing and fine-tuning bikes. Come by, tell me what you've got in mind and let's figure it out over a coffee.",
  heroCta: 'Give me a call',
  heroSub: "Or better yet, swing by the workshop. Coffee's always on.",
  meetTitle: 'Meet Rasmus',
  meetBody: 'Professional mechanic since 2013. Danish roots, Girona workshop.',
  meetCta: 'Read my story',
};

export const about = {
  title: 'About me',
  chapters: [
    {
      number: '01',
      title: 'The roots',
      meta: 'Denmark, 2013–present',
      body:
        "My name is Rasmus. I've been working with bikes professionally since 2013, but my relationship with cycling goes back much further. Growing up racing juniors in Denmark, I spent the warmer months on the road and the winters on the mountain bike. These days, when I'm not working at the shop, you'll find me riding pretty much anything with two wheels.",
      photo: require('../../assets/images/shadow-ride.jpg'),
      photoAlt: 'Shadow of a rider on the road, black and white',
    },
    {
      number: '02',
      title: 'Girona & the shop',
      meta: '2019–present',
      body:
        'In 2019, I moved to Girona, a place that quickly became home. Eventually, I decided to turn a long-time dream into reality and open my own bike shop. A place where I could do what I love, work on all kinds of bikes and bring a little more of the cycling community together.',
      photo: require('../../assets/images/shopfront.jpg'),
      photoAlt: 'A custom build in the BiciWorks shop window in Girona',
    },
  ],
  craft: {
    number: '03',
    title: 'Variety, people & coffee',
    paragraphs: [
      "For me, one of the best things about being a bike mechanic is the variety. I enjoy getting stuck into a challenging build just as much as finding a creative solution to a tricky mechanical problem. No two projects are quite the same, and that's exactly how I like it. But just as important as the bikes are the people behind them. I love getting to know my customers, catching up with familiar faces and meeting new ones.",
      "I wanted the shop to be more than just a workshop. Somewhere you can bring your bike, ask questions, share a coffee or simply drop by for a chat. And speaking of coffee, every custom build starts with one. Always served black, of course. I'm from Jutland, after all.",
    ],
    photo: require('../../assets/images/coffee-pour.jpg'),
    photoAlt: 'Rasmus pouring black coffee in the workshop',
  },
  closing:
    "Whether you've got a tricky bike problem, an idea for a custom build or just fancy a chat, you're always welcome to stop by.",
  closingCta: 'Get in touch',
};

export const contact = {
  title: 'Get in touch',
  intro:
    "Whether you've got your new dream-build brewing, a bike that's giving you trouble or just want to bounce an idea around, I'm always up for a chat.",
  detailsTitle: 'Drop by or reach out',
  details:
    "Rain or shine, I'm in the shop from 9–5. Coffee's on, so swing by for a chat. Not in Girona? Give me a call or drop me a message on WhatsApp.",
  formTitle: 'Send a message',
  formIntro:
    "Tell me a little about what you're looking for, what kind of riding you do or what you've got in mind. We can take it from there and figure things out together. I love talking bikes, sharing ideas and finding solutions to whatever comes through the workshop door.",
};
