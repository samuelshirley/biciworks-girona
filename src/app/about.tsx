import { StyleSheet, Text, View } from 'react-native';

import { Page } from '../components/Page';
import {
  Body,
  Button,
  Container,
  Eyebrow,
  Heading,
  Photo,
  StatementBand,
  useIsWide,
} from '../components/ui';
import { about, shop, statements } from '../content/site';
import { colors, fonts } from '../theme';

export default function About() {
  const isWide = useIsWide();
  const sectionPad = { paddingVertical: isWide ? 96 : 64 };

  return (
    <Page
      title="About Rasmus"
      path="/about"
      description={`Meet ${shop.owner}: Danish junior racer turned professional bike mechanic since 2013, now running his own workshop in ${shop.city}.`}>
      <Container style={{ paddingTop: isWide ? 112 : 64, paddingBottom: isWide ? 64 : 40 }}>
        <Eyebrow>{about.title}</Eyebrow>
        <Heading level={1} style={{ maxWidth: 820 }}>
          “{statements.sundayRide}”
        </Heading>
      </Container>

      {about.chapters.map((chapter, i) => {
        const photoFirst = i % 2 === 1;
        return (
          <Container key={chapter.number} style={sectionPad}>
            <View
              style={[
                styles.split,
                !isWide && styles.stack,
                isWide && photoFirst && { flexDirection: 'row-reverse' },
              ]}>
              <View style={[(isWide ? styles.splitItem : null), { justifyContent: 'center' }]}>
                <Text style={styles.chapterNumber}>{chapter.number}</Text>
                <Heading>{chapter.title}</Heading>
                <Text style={styles.meta}>{chapter.meta}</Text>
                <Body>{chapter.body}</Body>
              </View>
              <Photo source={chapter.photo} alt={chapter.photoAlt} style={[(isWide ? styles.splitItem : null), { minHeight: isWide ? 560 : 420 }]} />
            </View>
          </Container>
        );
      })}

      <View style={{ backgroundColor: colors.paperDeep, ...sectionPad }}>
        <Container style={{ maxWidth: 820 }}>
          <Text style={styles.chapterNumber}>{about.craft.number}</Text>
          <Heading>{about.craft.title}</Heading>
          {about.craft.paragraphs.map((p) => (
            <Body key={p.slice(0, 24)} style={{ marginTop: 20 }}>
              {p}
            </Body>
          ))}
          <Photo source={about.craft.photo} alt={about.craft.photoAlt} style={{ marginTop: 40, aspectRatio: 3 / 2 }} />
        </Container>
      </View>

      <StatementBand text={statements.sundaySession} tone="dark" />

      <Container style={[sectionPad, { alignItems: 'center' }]}>
        <Body style={{ textAlign: 'center', maxWidth: 640, fontSize: 21, lineHeight: 32, color: colors.ink }}>
          {about.closing}
        </Body>
        <View style={{ marginTop: 28 }}>
          <Button href="/contact" label={about.closingCta} />
        </View>
      </Container>
    </Page>
  );
}

const styles = StyleSheet.create({
  split: { flexDirection: 'row', gap: 64 },
  stack: { flexDirection: 'column', gap: 32 },
  splitItem: { flex: 1 },
  chapterNumber: {
    fontFamily: fonts.display,
    fontSize: 18,
    color: colors.accent,
    marginBottom: 8,
  },
  meta: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    color: colors.muted,
    marginTop: 8,
    marginBottom: 20,
    letterSpacing: 0.5,
  },
});
