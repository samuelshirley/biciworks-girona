import { links, shop } from '../content/site';

export function MapEmbed() {
  return (
    <iframe
      title={`Map of ${shop.name} in ${shop.city}`}
      src={links.mapEmbed}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      style={{ border: 0, width: '100%', height: 420, display: 'block', filter: 'grayscale(0.4)' }}
    />
  );
}
