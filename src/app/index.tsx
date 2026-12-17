import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';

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
import { home, links, shop, statements } from '../content/site';
import { colors, fonts } from '../theme';

const heroImage = require('../../assets/images/hero-rasmus.jpg');

function HeroCopy({ size }: { size: number }) {
  return (
    <>
      <Eyebrow color={colors.paperDeep}>Bike workshop · {shop.city}</Eyebrow>
      <Text role="heading" aria-level={1} style={[styles.heroText, { fontSize: size, lineHeight: size * 1.22 }]}>
        {home.hero}
      </Text>
      <View style={{ marginTop: 32 }}>
        <Button href={links.call} label={home.heroCta} />
      </View>
      <Text style={styles.heroSub}>{home.heroSub}</Text>
    </>
  );
}

export default function Home() {
  const isWide = useIsWide();
  const { height } = useWindowDimensions();

  return (
    <Page
      title=""
      path="/"
      description={`${shop.owner}'s bike workshop in ${shop.city}. Custom builds, repairs and fine-tuning, with the coffee always on. Open ${shop.hoursLong}.`}>
      {/* Hero: B/W photo of Rasmus in the workshop with the intro on top */}
      {isWide ? (
        <View style={[styles.hero, { height: Math.min(Math.max(height * 0.86, 620), 860) }]}>
          <Image
            source={heroImage}
            alt="Rasmus sitting on the workbench in the BiciWorks workshop with a coffee"
            contentFit="cover"
            contentPosition={{ left: '62%', top: '35%' }}
            style={StyleSheet.absoluteFill}
            priority="high"
          />
          <LinearGradient
            colors={['rgba(20,17,15,0.92)', 'rgba(20,17,15,0.55)', 'rgba(20,17,15,0)']}
            locations={[0, 0.45, 0.78]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={StyleSheet.absoluteFill}
          />
          <Container style={styles.heroContent}>
            <View style={{ maxWidth: 520 }}>
              <HeroCopy size={38} />
            </View>
          </Container>
        </View>
      ) : (
        <View style={{ backgroundColor: colors.ink }}>
          <Image
            source={heroImage}
            alt="Rasmus sitting on the workbench in the BiciWorks workshop with a coffee"
            contentFit="cover"
            contentPosition={{ left: '55%', top: '30%' }}
            style={{ width: '100%', aspectRatio: 4 / 3 }}
            priority="high"
          />
          <Container style={{ paddingTop: 32, paddingBottom: 56 }}>
            <HeroCopy size={26} />
          </Container>
        </View>
      )}

      <StatementBand text={statements.customBuild} tone="accent" />

      {/* Meet Rasmus */}
      <Container style={{ paddingVertical: isWide ? 112 : 72 }}>
        <View style={[styles.split, !isWide && styles.stack]}>
          <Photo
            source={require('../../assets/images/rasmus-wrenching.jpg')}
            alt="Rasmus working on an Argonaut in the stand"
            position="right"
            style={[(isWide ? styles.splitItem : null), { minHeight: isWide ? 480 : 300 }]}
          />
          <View style={[(isWide ? styles.splitItem : null), { justifyContent: 'center' }]}>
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
          <View style={[styles.split, !isWide && styles.stack, { alignItems: isWide ? 'center' : 'stretch' }]}>
            <View style={(isWide ? styles.splitItem : null)}>
              <Eyebrow color={colors.paperDeep}>Sunday sessions</Eyebrow>
              <Text style={[styles.sunday, { fontSize: isWide ? 38 : 26, lineHeight: (isWide ? 38 : 26) * 1.25 }]}>
                {statements.sundayRide}
                {'\n'}
                <Text style={{ color: colors.accent }}>{statements.sundaySession}</Text>
              </Text>
              <View style={{ marginTop: 36 }}>
                <Button
                  href={links.whatsapp('Hi Rasmus, can I join the Sunday ride?')}
                  label="Ask about the next ride"
                  variant="light"
                  external
                />
              </View>
            </View>
            <Photo
              source={require('../../assets/images/sunday-ride.jpg')}
              alt="Rasmus leading a group gravel ride"
              style={[(isWide ? styles.splitItem : null), { minHeight: isWide ? 620 : 420 }]}
            />
          </View>
        </Container>
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  hero: { justifyContent: 'center', backgroundColor: colors.ink, overflow: 'hidden' },
  heroContent: { paddingVertical: 72 },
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
