import { StyleSheet, Text, View } from 'react-native';

import { Page } from '../components/Page';
import { BookBand, PageIntro, Section } from '../components/Sections';
import { Body, Eyebrow, Gallery, Heading, useIsWide } from '../components/ui';
import { shop, workshop } from '../content/site';
import { colors, fonts } from '../theme';

export default function Workshop() {
  const isWide = useIsWide();
  return (
    <Page
      title="Workshop"
      path="/workshop"
      description={`Bike service, tuning, repairs and rebuilds in ${shop.city}. Road, gravel, MTB and beyond. Book in via email or WhatsApp.`}>
      <PageIntro label="01 / Workshop" title={workshop.intro} />

      <Section>
        <View style={[styles.split, !isWide && styles.stack]}>
          <View style={isWide ? { flex: 1 } : null}>
            <Eyebrow>Service & tuning</Eyebrow>
            <Heading>Any rider, any bike.</Heading>
            <Body style={{ marginTop: 20 }}>{workshop.body}</Body>
          </View>
          <View style={[isWide ? { flex: 1 } : null, styles.list]}>
            {workshop.services.map((s, i) => (
              <View key={s} style={styles.listItem}>
                <Text style={styles.listNumber}>{String(i + 1).padStart(2, '0')}</Text>
                <Text style={styles.listText}>{s}</Text>
              </View>
            ))}
          </View>
        </View>
      </Section>

      <Section tone="surface">
        <Gallery images={workshop.gallery} />
      </Section>

      <BookBand text={workshop.book} cta="Book your bike in" />
    </Page>
  );
}

const styles = StyleSheet.create({
  split: { flexDirection: 'row', gap: 80 },
  stack: { flexDirection: 'column', gap: 40 },
  list: { borderTopWidth: 1, borderTopColor: colors.line },
  listItem: {
    flexDirection: 'row',
    gap: 20,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
    alignItems: 'baseline',
  },
  listNumber: { fontFamily: fonts.mono, fontSize: 13, color: colors.muted, width: 24 },
  listText: { fontFamily: fonts.display, fontSize: 22, color: colors.ink, flex: 1 },
});
