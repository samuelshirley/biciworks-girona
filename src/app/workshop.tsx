import { View } from 'react-native';

import { Page } from '../components/Page';
import { BookBand, PageIntro, Section } from '../components/Sections';
import { Body, Gallery, Heading, useIsWide } from '../components/ui';
import { shop, workshop } from '../content/site';

export default function Workshop() {
  const isWide = useIsWide();
  return (
    <Page
      title="Workshop"
      path="/workshop"
      description={`${shop.owner}'s bike workshop in ${shop.city}: building, fixing and fine-tuning bikes, with the coffee always on.`}>
      <PageIntro label="01 / Workshop" title={workshop.intro} />

      <Section>
        <View style={[{ gap: 40 }, isWide && { flexDirection: 'row', gap: 80 }]}>
          <Heading style={isWide ? { flex: 1 } : null}>{workshop.craftTitle}</Heading>
          <View style={[{ gap: 20 }, isWide && { flex: 1.3 }]}>
            <Body>{workshop.craft}</Body>
            <Body>{workshop.vibe}</Body>
          </View>
        </View>
      </Section>

      <Section tone="surface">
        <Gallery images={workshop.gallery} />
      </Section>

      <BookBand text={workshop.closing} cta="Get in touch" />
    </Page>
  );
}
