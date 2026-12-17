import { Link, usePathname, type Href } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { links, shop } from '../content/site';
import { colors, fonts } from '../theme';
import { Button, Container, useIsWide } from './ui';

const nav: { href: Href; label: string }[] = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Header() {
  const isWide = useIsWide();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <View style={styles.header} role="banner">
      <Container style={styles.headerRow}>
        <Link href="/" style={styles.logo} aria-label={`${shop.name} home`}>
          {shop.name}
          <Text style={styles.logoDot}>.</Text>
        </Link>

        {isWide ? (
          <View style={styles.navRow} role="navigation">
            {nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                style={[styles.navLink, pathname === item.href && styles.navLinkActive]}>
                {item.label}
              </Link>
            ))}
            <Button href={links.call} label="Call" />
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
              key={item.label}
              href={item.href}
              onPress={() => setOpen(false)}
              style={[styles.mobileNavLink, pathname === item.href && styles.navLinkActive]}>
              {item.label}
            </Link>
          ))}
          <View style={{ marginTop: 12 }}>
            <Button href={links.call} label="Give me a call" />
          </View>
        </Container>
      )}
    </View>
  );
}

export function Footer() {
  const isWide = useIsWide();
  const items = [
    { label: `Mon–Fri ${shop.hours}, rain or shine` },
    { label: shop.address, href: links.map as Href },
    { label: shop.phoneDisplay, href: links.call as Href },
    { label: 'WhatsApp', href: links.whatsapp() as Href },
    { label: 'Instagram', href: shop.instagram as Href },
  ];
  return (
    <View style={styles.footer} role="contentinfo">
      <Container>
        <View style={[styles.footerRow, !isWide && { flexDirection: 'column', alignItems: 'flex-start' }]}>
          <Text style={styles.footerLogo}>
            {shop.name}
            <Text style={styles.logoDot}>.</Text>
          </Text>
          <View style={[styles.footerItems, !isWide && { flexDirection: 'column', gap: 10 }]}>
            {items.map((item) =>
              item.href ? (
                <Link key={item.label} href={item.href} style={styles.footerItem} target="_blank">
                  {item.label}
                </Link>
              ) : (
                <Text key={item.label} style={styles.footerItem}>
                  {item.label}
                </Text>
              ),
            )}
          </View>
        </View>
        <Text style={styles.copyright}>
          © {new Date().getFullYear()} {shop.name} · Bike workshop in {shop.city}
        </Text>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.paper,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 76,
  },
  logo: {
    fontFamily: fonts.display,
    fontSize: 26,
    color: colors.ink,
    letterSpacing: -0.5,
  },
  logoDot: { color: colors.accent },
  navRow: { flexDirection: 'row', alignItems: 'center', gap: 32 },
  navLink: {
    fontFamily: fonts.bodyMedium,
    fontSize: 16,
    color: colors.inkSoft,
    paddingVertical: 6,
  },
  navLinkActive: {
    color: colors.ink,
    textDecorationLine: 'underline',
    textDecorationColor: colors.accent,
  },
  menuButton: { paddingVertical: 10, paddingHorizontal: 4 },
  menuButtonText: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.ink },
  mobileNav: { paddingBottom: 24 },
  mobileNavLink: {
    fontFamily: fonts.display,
    fontSize: 28,
    color: colors.ink,
    paddingVertical: 10,
  },
  footer: { backgroundColor: colors.ink, paddingVertical: 48 },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 24,
  },
  footerLogo: { fontFamily: fonts.display, fontSize: 24, color: colors.paper },
  footerItems: { flexDirection: 'row', gap: 28, flexWrap: 'wrap' },
  footerItem: { fontFamily: fonts.bodyMedium, fontSize: 15, color: colors.paper },
  copyright: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.muted,
    marginTop: 36,
  },
});
