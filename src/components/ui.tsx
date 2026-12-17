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

import type { GalleryImage } from '../content/site';
import { colors, fonts, layout } from '../theme';

export function useIsWide() {
  const { width } = useWindowDimensions();
  return width >= layout.wide;
}

export function Container({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.container, style]}>{children}</View>;
}

/** Small mono label above headings, e.g. "01 / Workshop". */
export function Eyebrow({ children, color = colors.inkSoft }: { children: ReactNode; color?: string }) {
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
  const size = level === 1 ? (isWide ? 64 : 40) : level === 2 ? (isWide ? 44 : 32) : isWide ? 26 : 22;
  return (
    <Text
      role="heading"
      aria-level={level}
      style={[styles.heading, { fontSize: size, lineHeight: size * 1.08 }, style]}>
      {children}
    </Text>
  );
}

export function Body({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[styles.body, style]}>{children}</Text>;
}

type ButtonVariant = 'primary' | 'dark' | 'outline' | 'outlineLight' | 'text';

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
      <Pressable role="link" style={StyleSheet.flatten([styles.button, buttonVariants[variant]])}>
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
      <Image
        source={source}
        alt={alt}
        contentFit="cover"
        contentPosition={position}
        style={StyleSheet.absoluteFill}
        transition={200}
      />
    </View>
  );
}

/** Simple image grid: 3 columns on desktop, 2 on mobile, portrait crops. */
export function Gallery({ images }: { images: GalleryImage[] }) {
  const isWide = useIsWide();
  const cols = isWide ? 3 : 2;
  const gap = isWide ? 12 : 8;
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap }}>
      {images.map((image) => (
        <Photo
          key={image.alt}
          source={image.source}
          alt={image.alt}
          style={{
            width: `calc((100% - ${gap * (cols - 1)}px) / ${cols})` as unknown as number,
            aspectRatio: 4 / 5,
            minHeight: 0,
          }}
        />
      ))}
    </View>
  );
}

/** The brand's segmented rule line, used as a section divider. */
export function Rule({ light, style }: { light?: boolean; style?: StyleProp<ViewStyle> }) {
  return (
    <Image
      source={light ? require('../../assets/brand/rule-light.png') : require('../../assets/brand/rule-dark.png')}
      alt=""
      contentFit="fill"
      style={[{ width: '100%', height: 10 }, style as object]}
    />
  );
}

/** Full-width band with one big line of text. */
export function StatementBand({ text, tone = 'dark' }: { text: string; tone?: 'dark' | 'accent' }) {
  const isWide = useIsWide();
  const bg = tone === 'dark' ? colors.ink : colors.accent;
  const fg = tone === 'dark' ? colors.onDark : colors.ink;
  return (
    <View style={{ backgroundColor: bg, paddingVertical: isWide ? 112 : 72 }}>
      <Container>
        <Text
          style={[
            styles.statement,
            { color: fg, fontSize: isWide ? 44 : 28, lineHeight: (isWide ? 44 : 28) * 1.15 },
          ]}>
          {text}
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
    fontFamily: fonts.mono,
    fontSize: 13,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 16,
  },
  heading: {
    fontFamily: fonts.display,
    color: colors.ink,
    letterSpacing: -0.5,
  },
  body: {
    fontFamily: fonts.body,
    fontSize: 17,
    lineHeight: 28,
    color: colors.inkSoft,
  },
  button: {
    alignSelf: 'flex-start',
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  buttonLabel: {
    fontFamily: fonts.mono,
    fontSize: 14,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  photoFrame: {
    minHeight: 320,
    overflow: 'hidden',
    backgroundColor: colors.paperDeep,
  },
  statement: {
    fontFamily: fonts.display,
    maxWidth: 980,
    letterSpacing: -0.3,
  },
});

const buttonVariants: Record<ButtonVariant, ViewStyle> = {
  primary: { backgroundColor: colors.accent },
  dark: { backgroundColor: colors.ink },
  outline: { borderColor: colors.ink },
  outlineLight: { borderColor: colors.onDark },
  text: { paddingHorizontal: 0, paddingVertical: 6 },
};

const buttonLabelVariants: Record<ButtonVariant, TextStyle> = {
  primary: { color: colors.ink },
  dark: { color: colors.onDark },
  outline: { color: colors.ink },
  outlineLight: { color: colors.onDark },
  text: { color: colors.ink, textDecorationLine: 'underline', textDecorationColor: colors.accent },
};
