import { StyleSheet, Text, View } from 'react-native';

import { Page } from '../components/Page';
import { BookBand, PageIntro, Section } from '../components/Sections';
import { Body, Eyebrow, Gallery, Heading, useIsWide } from '../components/ui';
import { customBikes, shop } from '../content/site';
import { colors, fonts } from '../theme';

export default function CustomBikes() {
  const isWide = useIsWide();
  return (
    <Page
      title="Custom Bikes"
      path="/custom-bikes"
      description={`World-class custom bike builds in ${shop.city} with partners like Belle Cycles, ENVE and CeramicSpeed.`}>
      <PageIntro label="02 / Custom Bikes" title={customBikes.intro} body={customBikes.body} />

      <Section tone="surface">
        <Gallery images={customBikes.gallery} />
      </Section>

      <Section>
        <View style={[{ gap: 32 }, isWide && { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }]}>
          <View>
            <Eyebrow>{customBikes.partnersTitle}</Eyebrow>
            <Heading>Brand partners</Heading>
          </View>
          <View style={[styles.partners, !isWide && { flexDirection: 'column', gap: 0 }]}>
            {customBikes.partners.map((p) => (
              <Text key={p} style={[styles.partner, !isWide && styles.partnerStacked]}>
                {p}
              </Text>
            ))}
          </View>
        </View>
        <Body style={{ marginTop: 32, maxWidth: 640 }}>
          Plus a solid selection of tyres, tubes, nutrition and other ride essentials in the shop.
        </Body>
      </Section>

      <BookBand text={customBikes.cta} cta="Start a build" />
    </Page>
  );
}

const styles = StyleSheet.create({
  partners: { flexDirection: 'row', gap: 40, flexWrap: 'wrap' },
  partner: {
    fontFamily: fonts.displayMedium,
    fontSize: 26,
    color: colors.ink,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  partnerStacked: { paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.line },
});
