import { Page } from '../components/Page';
import { BookBand, PageIntro, Section } from '../components/Sections';
import { Gallery } from '../components/ui';
import { customBikes } from '../content/site';

export default function CustomBikes() {
  return (
    <Page path="/custom-bikes">
      <PageIntro label="02 / Custom Bikes" title={`“${customBikes.intro}”`} body={customBikes.body} />

      <Section tone="surface">
        <Gallery images={customBikes.gallery} />
      </Section>

      <BookBand text={customBikes.cta} cta="Get in touch" />
    </Page>
  );
}
