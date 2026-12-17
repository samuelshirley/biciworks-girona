import Head from 'expo-router/head';
import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';

import { shop } from '../content/site';
import { colors } from '../theme';
import { Footer, Header } from './SiteChrome';

export function Page({
  title,
  description,
  path,
  children,
}: {
  title: string;
  description: string;
  path: string;
  children: ReactNode;
}) {
  const fullTitle = title ? `${title} · ${shop.name} Girona` : `${shop.name} Girona · Bike workshop, service & custom builds`;
  const url = `https://${shop.domain}${path}`;
  return (
    <>
      <Head>
        <title>{fullTitle}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
      </Head>
      <ScrollView style={{ flex: 1, backgroundColor: colors.paper }}>
        <Header />
        <View role="main">{children}</View>
        <Footer />
      </ScrollView>
    </>
  );
}
