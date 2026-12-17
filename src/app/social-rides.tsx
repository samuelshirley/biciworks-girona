import { StyleSheet, Text, View } from 'react-native';

import { Page } from '../components/Page';
import { BookBand, PageIntro, Section } from '../components/Sections';
import { Body, Eyebrow, Gallery, Heading, useIsWide } from '../components/ui';
import { shop, socialRides } from '../content/site';
import { colors, fonts } from '../theme';

export default function SocialRides() {
  const isWide = useIsWide();
  const rides = socialRides.upcoming;
  return (
    <Page
      title="Social Rides"
      path="/social-rides"
      description={`Sunday rides from ${shop.name} in ${shop.city}. Every Sunday ride starts with a good cup of coffee.`}>
      <PageIntro label="03 / Social Rides" title={`“${socialRides.intro} ${socialRides.body}”`} />

      {rides.length ? (
      <Section>
        <View style={[{ gap: 40 }, isWide && { flexDirection: 'row' }]}>
          <View style={isWide ? { flex: 1 } : null}>
            <Eyebrow>Upcoming</Eyebrow>
            <Heading>Next rides</Heading>
          </View>
          <View style={[isWide ? { flex: 1.4 } : null, styles.list]}>
            {rides.map((r) => (
                <View key={r.date + r.title} style={styles.ride}>
                  <Text style={styles.rideDate}>{r.date}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.rideTitle}>{r.title}</Text>
                    {r.note ? <Body style={{ fontSize: 15 }}>{r.note}</Body> : null}
                  </View>
                </View>
              ))}
          </View>
        </View>
      </Section>
      ) : null}

      <Section tone="surface">
        <Gallery images={socialRides.gallery} />
      </Section>

      <BookBand text="Not in Girona? Give me a call or drop me a message on WhatsApp." cta="Instagram" href={shop.instagram} />
    </Page>
  );
}

const styles = StyleSheet.create({
  list: { borderTopWidth: 1, borderTopColor: colors.line, borderBottomWidth: 1, borderBottomColor: colors.line },
  ride: { flexDirection: 'row', gap: 24, paddingVertical: 18, borderBottomWidth: 1, borderBottomColor: colors.line },
  rideDate: { fontFamily: fonts.mono, fontSize: 14, color: colors.inkSoft, width: 110, textTransform: 'uppercase' },
  rideTitle: { fontFamily: fonts.display, fontSize: 22, color: colors.ink },
});
