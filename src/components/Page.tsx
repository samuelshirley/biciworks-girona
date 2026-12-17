import Head from 'expo-router/head';
import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';

import seo from '../content/seo.json';
import { colors } from '../theme';
import { Footer, Header } from './SiteChrome';

type SeoPage = { title: string; description: string; noindex?: boolean };

/** Page shell. Head tags for each route live in content/seo.json. */
export function Page({ path, children }: { path: keyof typeof seo.pages; children: ReactNode }) {
  const page: SeoPage = seo.pages[path];
  return (
    <>
      {/* Static HTML already carries the full head (scripts/inject-head.mjs); this keeps the title right on in-app navigation. */}
      <Head>
        <title>{page.title}</title>
      </Head>
      <ScrollView style={{ flex: 1, backgroundColor: colors.paper }}>
        <Header />
        <View role="main">{children}</View>
        <Footer />
      </ScrollView>
    </>
  );
}
