import { Image, type ImageSource } from 'expo-image';
import { Link, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';

import { colors, fonts, layout } from '../theme';

export function useIsWide() {
  const { width } = useWindowDimensions();
  return width >= layout.wide;
}

export function Container({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.container, style]}>{children}</View>;
}

export function Eyebrow({ children, color = colors.accent }: { children: ReactNode; color?: string }) {
  return <Text style={[styles.eyebrow, { color }]}>{children}</Text>;
}

export function Heading({
  children,
  level = 2,
  style,
}: {
  children: ReactNode;
  level?: 1 | 2 | 3;
  style?: StyleProp<TextStyle>;
}) {
  const isWide = useIsWide();
  const size = level === 1 ? (isWide ? 56 : 38) : level === 2 ? (isWide ? 40 : 30) : 24;
  return (
    <Text
      role="heading"
      aria-level={level}
      style={[styles.heading, { fontSize: size, lineHeight: size * 1.12 }, style]}>
      {children}
    </Text>
  );
}

export function Body({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[styles.body, style]}>{children}</Text>;
}

type ButtonVariant = 'primary' | 'light' | 'outline' | 'text';

export function Button({
  href,
  label,
  variant = 'primary',
  external,
}: {
  href: Href;
  label: string;
  variant?: ButtonVariant;
  external?: boolean;
}) {
  return (
    <Link href={href} asChild target={external ? '_blank' : undefined} rel={external ? 'noopener' : undefined}>
      <Pressable
        role="link"
        style={StyleSheet.flatten([styles.button, buttonVariants[variant]])}>
        <Text style={[styles.buttonLabel, buttonLabelVariants[variant]]}>
          {label}
          {variant === 'text' ? '  →' : ''}
        </Text>
      </Pressable>
    </Link>
  );
}

export function Photo({
  source,
  alt,
  style,
  position = 'center',
}: {
  source: ImageSource | number;
  alt: string;
  style?: StyleProp<ViewStyle>;
  position?: 'center' | 'top' | 'bottom' | 'left' | 'right';
}) {
  return (
    <View style={[styles.photoFrame, style]}>
      <Image source={source} alt={alt} contentFit="cover" contentPosition={position} style={StyleSheet.absoluteFill} transition={200} />
    </View>
  );
}

/** Stand-in for photography until the real images arrive. */
export function PhotoPlaceholder({
  caption,
  style,
  dark,
}: {
  caption: string;
  style?: StyleProp<ViewStyle>;
  dark?: boolean;
}) {
  return (
    <View
      role="img"
      aria-label={caption}
      style={[styles.photo, dark && { backgroundColor: '#2A2622', borderColor: '#3A342E' }, style]}>
      <Text style={[styles.photoLabel, dark && { color: '#9A9086' }]}>Photo: {caption}</Text>
    </View>
  );
}

/** Full-width band with one big quote. */
export function StatementBand({ text, tone = 'dark' }: { text: string; tone?: 'dark' | 'accent' | 'paper' }) {
  const isWide = useIsWide();
  const bg = tone === 'dark' ? colors.ink : tone === 'accent' ? colors.accent : colors.paperDeep;
  const fg = tone === 'paper' ? colors.ink : colors.paper;
  return (
    <View style={{ backgroundColor: bg, paddingVertical: isWide ? 96 : 64 }}>
      <Container>
        <Text
          style={[
            styles.statement,
            { color: fg, fontSize: isWide ? 44 : 28, lineHeight: (isWide ? 44 : 28) * 1.2 },
          ]}>
          “{text}”
        </Text>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    maxWidth: layout.maxWidth,
    alignSelf: 'center',
    paddingHorizontal: layout.gutter,
  },
  eyebrow: {
    fontFamily: fonts.bodyBold,
    fontSize: 13,
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  heading: {
    fontFamily: fonts.display,
    color: colors.ink,
    letterSpacing: -0.5,
  },
  body: {
    fontFamily: fonts.body,
    fontSize: 18,
    lineHeight: 29,
    color: colors.inkSoft,
  },
  button: {
    alignSelf: 'flex-start',
    paddingVertical: 15,
    paddingHorizontal: 26,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  buttonLabel: {
    fontFamily: fonts.bodyBold,
    fontSize: 16,
  },
  photo: {
    backgroundColor: colors.paperDeep,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    minHeight: 320,
  },
  photoFrame: {
    minHeight: 320,
    borderRadius: 4,
    overflow: 'hidden',
    backgroundColor: colors.paperDeep,
  },
  photoLabel: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    color: colors.muted,
    textAlign: 'center',
  },
  statement: {
    fontFamily: fonts.displayItalic,
    textAlign: 'center',
    maxWidth: 900,
    alignSelf: 'center',
  },
});

const buttonVariants: Record<ButtonVariant, ViewStyle> = {
  primary: { backgroundColor: colors.accent },
  light: { backgroundColor: colors.paper },
  outline: { borderColor: colors.ink },
  text: { paddingHorizontal: 0, paddingVertical: 6, borderRadius: 0 },
};

const buttonLabelVariants: Record<ButtonVariant, TextStyle> = {
  primary: { color: colors.white },
  light: { color: colors.ink },
  outline: { color: colors.ink },
  text: { color: colors.accent },
};
