import type { Href } from 'expo-router';
import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { links } from '../content/site';
import { colors, fonts } from '../theme';
import { Body, Button, Container, Eyebrow, Heading, useIsWide } from './ui';

/** Dark page header: mono label, big light headline, short paragraph. */
export function PageIntro({ label, title, body }: { label: string; title: string; body?: string }) {
  const isWide = useIsWide();
  return (
    <View style={{ backgroundColor: colors.ink }}>
      <Container style={{ paddingTop: isWide ? 104 : 56, paddingBottom: isWide ? 96 : 56 }}>
        <Eyebrow color={colors.accent}>{label}</Eyebrow>
        <Heading level={1} style={{ color: colors.onDark, maxWidth: 940 }}>
          {title}
        </Heading>
        {body ? (
          <Body style={{ color: colors.onDarkMuted, marginTop: 24, maxWidth: 680, fontSize: 18, lineHeight: 30 }}>
            {body}
          </Body>
        ) : null}
      </Container>
    </View>
  );
}

export function Section({ children, tone = 'light' }: { children: ReactNode; tone?: 'light' | 'surface' }) {
  const isWide = useIsWide();
  return (
    <View style={{ backgroundColor: tone === 'surface' ? colors.surface : colors.paper }}>
      <Container style={{ paddingVertical: isWide ? 96 : 64 }}>{children}</Container>
    </View>
  );
}

/** Orange closing band with the booking line and the two ways to reach the shop. */
export function BookBand({ text, cta = 'Get in touch', href = '/contact' }: { text: string; cta?: string; href?: Href }) {
  const isWide = useIsWide();
  return (
    <View style={{ backgroundColor: colors.accent }}>
      <Container
        style={[
          { paddingVertical: isWide ? 72 : 48, gap: 28 },
          isWide && { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
        ]}>
        <Text style={[styles.bandText, { fontSize: isWide ? 32 : 24 }]}>{text}</Text>
        <View style={styles.buttonRow}>
          <Button href={href} label={cta} variant="dark" external={String(href).startsWith('http')} />
          <Button href={links.whatsapp()} label="WhatsApp" variant="outline" external />
        </View>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  bandText: { fontFamily: fonts.display, color: colors.ink, maxWidth: 640, lineHeight: 38 },
  buttonRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
});
