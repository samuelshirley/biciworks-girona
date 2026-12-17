import { Image } from 'expo-image';
import { Link, usePathname, type Href } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { links, nav, shop } from '../content/site';
import { colors, fonts } from '../theme';
import { Button, Container, Rule, useIsWide } from './ui';

const wordmark = require('../../assets/brand/wordmark-light.png');
const boar = require('../../assets/brand/boar-light.png');

export function Header() {
  const isWide = useIsWide();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <View style={styles.header} role="banner">
      <Container style={[styles.headerRow, { height: isWide ? 84 : 68 }]}>
        <Link href="/" aria-label={`${shop.name} home`}>
          <Image
            source={wordmark}
            alt={shop.name}
            contentFit="contain"
            style={{ width: isWide ? 200 : 150, height: isWide ? 28 : 21 }}
          />
        </Link>

        {isWide ? (
          <View style={styles.navRow} role="navigation">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href as Href}
                style={[styles.navLink, pathname === item.href && styles.navLinkActive]}>
                {item.label}
              </Link>
            ))}
          </View>
        ) : (
          <Pressable
            onPress={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            style={styles.menuButton}>
            <Text style={styles.menuButtonText}>{open ? 'Close' : 'Menu'}</Text>
          </Pressable>
        )}
      </Container>

      {!isWide && open && (
        <Container style={styles.mobileNav}>
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href as Href}
              onPress={() => setOpen(false)}
              style={[styles.mobileNavLink, pathname === item.href && { color: colors.accent }]}>
              {item.label}
            </Link>
          ))}
          <View style={{ marginTop: 20 }}>
            <Button href={links.whatsapp()} label="WhatsApp us" external />
          </View>
        </Container>
      )}
    </View>
  );
}

export function Footer() {
  const isWide = useIsWide();
  return (
    <View style={styles.footer} role="contentinfo">
      <Container>
        <Rule light style={{ marginBottom: 48, opacity: 0.5 }} />
        <View style={[styles.footerRow, !isWide && { flexDirection: 'column', gap: 36 }]}>
          <Image source={boar} alt="BiciWorks boar" contentFit="contain" style={{ width: 72, height: 69 }} />

          <FooterCol title="Workshop">
            <FooterLink href={links.map} label={shop.address} />
          </FooterCol>

          <FooterCol title="Hours">
            {shop.hours.map((h) => (
              <Text key={h.days} style={styles.footerText}>
                {h.days}: {h.time}
              </Text>
            ))}
          </FooterCol>

          <FooterCol title="Contact">
            <FooterLink href={links.call} label={shop.phoneDisplay} />
            <FooterLink href={links.email} label={shop.email} />
            <FooterLink href={links.whatsapp()} label="WhatsApp" />
            <FooterLink href={shop.instagram} label={shop.instagramHandle} />
          </FooterCol>
        </View>
        <Text style={styles.copyright}>
          © {new Date().getFullYear()} {shop.name} Girona · Service & tuning · Custom builds
        </Text>
      </Container>
    </View>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: 6, minWidth: 180 }}>
      <Text style={styles.footerTitle}>{title}</Text>
      {children}
    </View>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  const external = href.startsWith('http');
  return (
    <Link href={href as Href} style={styles.footerText} target={external ? '_blank' : undefined}>
      {label}
    </Link>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: colors.ink },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  navRow: { flexDirection: 'row', alignItems: 'center', gap: 32 },
  navLink: {
    fontFamily: fonts.mono,
    fontSize: 13,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: colors.onDarkMuted,
    paddingVertical: 6,
  },
  navLinkActive: {
    color: colors.onDark,
    borderBottomWidth: 2,
    borderBottomColor: colors.accent,
  },
  menuButton: { paddingVertical: 10, paddingHorizontal: 4 },
  menuButtonText: {
    fontFamily: fonts.mono,
    fontSize: 14,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: colors.onDark,
  },
  mobileNav: { paddingBottom: 28, paddingTop: 8 },
  mobileNavLink: {
    fontFamily: fonts.display,
    fontSize: 32,
    color: colors.onDark,
    paddingVertical: 8,
  },
  footer: { backgroundColor: colors.ink, paddingTop: 64, paddingBottom: 40 },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 32 },
  footerTitle: {
    fontFamily: fonts.mono,
    fontSize: 12,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: colors.accent,
    marginBottom: 6,
  },
  footerText: { fontFamily: fonts.body, fontSize: 15, lineHeight: 24, color: colors.onDark },
  copyright: {
    fontFamily: fonts.mono,
    fontSize: 12,
    letterSpacing: 1,
    color: colors.onDarkMuted,
    marginTop: 56,
    textTransform: 'uppercase',
  },
});
