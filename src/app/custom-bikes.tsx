import { Page } from '../components/Page';
import { BookBand, PageIntro, Section } from '../components/Sections';
import { Gallery } from '../components/ui';
import { customBikes, shop } from '../content/site';

export default function CustomBikes() {
  return (
    <Page
      title="Custom Bikes"
      path="/custom-bikes"
      description={`Custom bike builds at ${shop.name} in ${shop.city}. Every custom build starts with a good cup of coffee.`}>
      <PageIntro label="02 / Custom Bikes" title={`“${customBikes.intro}”`} body={customBikes.body} />

      <Section tone="surface">
        <Gallery images={customBikes.gallery} />
      </Section>

      <BookBand text={customBikes.cta} cta="Get in touch" />
    </Page>
  );
}
