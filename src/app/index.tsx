import { StyleSheet, Text, View } from 'react-native';

import { Page } from '../components/Page';
import {
  Body,
  Button,
  Container,
  Eyebrow,
  Heading,
  PhotoPlaceholder,
  StatementBand,
  useIsWide,
} from '../components/ui';
import { home, links, shop, statements } from '../content/site';
import { colors, fonts } from '../theme';

export default function Home() {
  const isWide = useIsWide();

  return (
    <Page
      title=""
      path="/"
      description={`${shop.owner}'s bike workshop in ${shop.city}. Custom builds, repairs and fine-tuning, with the coffee always on. Open ${shop.hoursLong}.`}>
      {/* Hero: full-width B/W photo of Rasmus in the workshop, copy on top */}
      <View style={[styles.hero, { minHeight: isWide ? 640 : 560 }]}>
        <PhotoPlaceholder
          dark
          caption="Rasmus in the workshop (black and white, full width)"
          style={[StyleSheet.absoluteFill, { alignItems: 'flex-end', justifyContent: 'flex-start' }]}
        />
        <View style={styles.heroScrim} />
        <Container style={styles.heroContent}>
          <Eyebrow color={colors.paperDeep}>Bike workshop · {shop.city}</Eyebrow>
          <Text
            role="heading"
            aria-level={1}
            style={[
              styles.heroText,
              { fontSize: isWide ? 44 : 28, lineHeight: (isWide ? 44 : 28) * 1.22 },
            ]}>
            {home.hero}
          </Text>
          <View style={{ marginTop: 32 }}>
            <Button href={links.call} label={home.heroCta} />
          </View>
          <Text style={styles.heroSub}>{home.heroSub}</Text>
        </Container>
      </View>

      <StatementBand text={statements.customBuild} tone="accent" />

      {/* Meet Rasmus */}
      <Container style={{ paddingVertical: isWide ? 112 : 72 }}>
        <View style={[styles.split, !isWide && styles.stack]}>
          <PhotoPlaceholder caption="Rasmus working on a bike" style={styles.splitItem} />
          <View style={[styles.splitItem, { justifyContent: 'center' }]}>
            <Eyebrow>{home.meetTitle}</Eyebrow>
            <Heading>Professional mechanic since 2013.</Heading>
            <Body style={{ marginTop: 16, marginBottom: 24 }}>{home.meetBody}</Body>
            <Button href="/about" label={home.meetCta} variant="text" />
          </View>
        </View>
      </Container>

      {/* Community / Sunday sessions */}
      <View style={{ backgroundColor: colors.ink, paddingVertical: isWide ? 112 : 72 }}>
        <Container>
          <Eyebrow color={colors.paperDeep}>Sunday sessions</Eyebrow>
          <Text style={[styles.sunday, { fontSize: isWide ? 40 : 26, lineHeight: (isWide ? 40 : 26) * 1.25 }]}>
            {statements.sundayRide}
            {'\n'}
            <Text style={{ color: colors.accent }}>{statements.sundaySession}</Text>
          </Text>
          <View style={{ marginTop: 36 }}>
            <Button href={links.whatsapp('Hi Rasmus, can I join the Sunday ride?')} label="Ask about the next ride" variant="light" external />
          </View>
        </Container>
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  hero: { justifyContent: 'flex-end', backgroundColor: colors.ink },
  heroScrim: {
    position: 'absolute', top: 0, right: 0, bottom: 0, left: 0,
    backgroundColor: 'rgba(20,17,15,0.45)',
  },
  heroContent: { paddingTop: 120, paddingBottom: 72 },
  heroText: {
    fontFamily: fonts.display,
    color: colors.paper,
    maxWidth: 860,
    letterSpacing: -0.3,
  },
  heroSub: {
    fontFamily: fonts.body,
    fontSize: 17,
    color: colors.paperDeep,
    marginTop: 18,
  },
  split: { flexDirection: 'row', gap: 64 },
  stack: { flexDirection: 'column', gap: 32 },
  splitItem: { flex: 1 },
  sunday: {
    fontFamily: fonts.displayItalic,
    color: colors.paper,
    maxWidth: 900,
  },
});
