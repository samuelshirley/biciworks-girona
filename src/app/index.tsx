import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, type Href } from 'expo-router';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { Page } from '../components/Page';
import { Body, Button, Container, Eyebrow, Heading, Photo, StatementBand, useIsWide } from '../components/ui';
import { home, images, links, shop, statements } from '../content/site';
import { colors, fonts } from '../theme';

const fullLogo = require('../../assets/brand/logo-full-light.png');

export default function Home() {
  const isWide = useIsWide();
  const { height } = useWindowDimensions();
  const pad = isWide ? 112 : 72;

  const heroCopy = (
    <>
      <Image
        source={fullLogo}
        alt="BiciWorks: Service & Tuning, Custom Builds, Girona, Catalonia"
        contentFit="contain"
        style={{ width: isWide ? 520 : '100%', aspectRatio: 1200 / 270 }}
      />
      <Text role="heading" aria-level={1} style={[styles.heroText, { fontSize: isWide ? 24 : 20 }]}>
        “{home.hero}”
      </Text>
      <View style={styles.buttonRow}>
        <Button href={links.call} label={home.heroCta} />
        <Button href={links.whatsapp()} label="WhatsApp" variant="outlineLight" external />
      </View>
      <Text style={styles.heroSub}>{home.heroSub}</Text>
    </>
  );

  return (
    <Page
      title=""
      path="/"
      description={`${shop.owner}’s bike workshop in ${shop.city}: building, fixing and fine-tuning bikes at ${shop.address}. Coffee’s always on.`}>
      {/* Hero */}
      {isWide ? (
        <View style={[styles.hero, { height: Math.min(Math.max(height * 0.88, 640), 900) }]}>
          <Image
            source={images.hero}
            alt="Rasmus sitting on the workbench in the BiciWorks workshop with a coffee"
            contentFit="cover"
            contentPosition={{ left: '62%', top: '35%' }}
            style={StyleSheet.absoluteFill}
            priority="high"
          />
          <LinearGradient
            colors={['rgba(35,31,32,0.94)', 'rgba(35,31,32,0.6)', 'rgba(35,31,32,0)']}
            locations={[0, 0.45, 0.8]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={StyleSheet.absoluteFill}
          />
          <Container style={{ paddingVertical: 72 }}>
            <View style={{ maxWidth: 560 }}>{heroCopy}</View>
          </Container>
        </View>
      ) : (
        <View style={{ backgroundColor: colors.ink }}>
          <Image
            source={images.hero}
            alt="Rasmus sitting on the workbench in the BiciWorks workshop with a coffee"
            contentFit="cover"
            contentPosition={{ left: '55%', top: '30%' }}
            style={{ width: '100%', aspectRatio: 4 / 3 }}
            priority="high"
          />
          <Container style={{ paddingTop: 32, paddingBottom: 56 }}>{heroCopy}</Container>
        </View>
      )}

      {/* Location and hours, right up front */}
      <View style={{ backgroundColor: colors.accent }}>
        <Container style={[styles.infoRow, !isWide && { flexDirection: 'column', gap: 20 }]}>
          <InfoItem label="Find us" value={shop.address} href={links.map} />
          <InfoItem label="Open" value={shop.hoursShort} />
          <InfoItem label="Call / WhatsApp" value={shop.phoneDisplay} href={links.call} />
        </Container>
      </View>

      {/* What we do */}
      <Container style={{ paddingVertical: pad }}>
        <View style={[styles.tiles, !isWide && { flexDirection: 'column' }]}>
          {home.sections.map((s, i) => (
            <Link key={s.href} href={s.href as Href} asChild>
              <Pressable style={isWide ? { flex: 1 } : undefined} role="link" aria-label={s.title}>
                <Photo source={s.image} alt={s.alt} style={{ aspectRatio: 4 / 5, minHeight: 0 }} />
                <Text style={styles.tileNumber}>0{i + 1}</Text>
                <Heading level={3}>{s.title}</Heading>
                <Body style={{ marginTop: 6, fontSize: 16, lineHeight: 25 }}>{s.body}</Body>
              </Pressable>
            </Link>
          ))}
        </View>
      </Container>

      <StatementBand text={`“${statements.customBuild}”`} />

      {/* Meet Rasmus */}
      <Container style={{ paddingVertical: pad }}>
        <View style={[styles.split, !isWide && styles.stack]}>
          <Photo
            source={images.wrenching}
            alt="Rasmus working on an Argonaut in the stand"
            position="right"
            style={[isWide ? styles.splitItem : null, { minHeight: isWide ? 640 : 300 }]}
          />
          <View style={[isWide ? styles.splitItem : null, { justifyContent: 'center' }]}>
            <Eyebrow>{home.rasmus.title}</Eyebrow>
            <Heading>{home.rasmus.headline}</Heading>
            {home.rasmus.chapters.map((c) => (
              <View key={c.number} style={{ marginTop: 32 }}>
                <Text style={styles.chapterMeta}>
                  {c.number} / {c.title} · {c.meta}
                </Text>
                <Body>{c.body}</Body>
              </View>
            ))}
            <View style={{ marginTop: 28 }}>
              <Button href="/workshop" label="The workshop" variant="text" />
            </View>
          </View>
        </View>
      </Container>
    </Page>
  );
}

function InfoItem({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <View style={{ flex: 1 }}>
      <Text style={styles.infoLabel}>{label}</Text>
      {href ? (
        <Link href={href as Href} style={styles.infoValue} target={href.startsWith('http') ? '_blank' : undefined}>
          {value}
        </Link>
      ) : (
        <Text style={styles.infoValue}>{value}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { justifyContent: 'center', backgroundColor: colors.ink, overflow: 'hidden' },
  heroText: {
    fontFamily: fonts.display,
    color: colors.onDark,
    lineHeight: 34,
    marginTop: 36,
    maxWidth: 520,
  },
  heroSub: { fontFamily: fonts.body, fontSize: 16, color: colors.onDarkMuted, marginTop: 18 },
  chapterMeta: {
    fontFamily: fonts.mono,
    fontSize: 12,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: colors.muted,
    marginBottom: 8,
  },
  buttonRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 32 },
  infoRow: { flexDirection: 'row', gap: 32, paddingVertical: 28 },
  infoLabel: {
    fontFamily: fonts.mono,
    fontSize: 12,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: colors.ink,
    opacity: 0.75,
    marginBottom: 4,
  },
  infoValue: { fontFamily: fonts.displayBook, fontSize: 18, color: colors.ink },
  tiles: { flexDirection: 'row', gap: 24, rowGap: 48 },
  tileNumber: {
    fontFamily: fonts.mono,
    fontSize: 13,
    color: colors.muted,
    marginTop: 16,
    marginBottom: 4,
  },
  split: { flexDirection: 'row', gap: 64 },
  stack: { flexDirection: 'column', gap: 32 },
  splitItem: { flex: 1 },
});
