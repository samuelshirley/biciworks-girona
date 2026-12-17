import { View } from 'react-native';

import { Page } from '../components/Page';
import { Body, Button, Container, Eyebrow, Heading, Photo, useIsWide } from '../components/ui';

export default function NotFound() {
  const isWide = useIsWide();
  return (
    <Page title="Page not found" path="/404" description="This page doesn't exist.">
      <Container style={{ paddingVertical: isWide ? 112 : 56 }}>
        <View style={{ flexDirection: isWide ? 'row' : 'column', gap: isWide ? 64 : 32, alignItems: isWide ? 'center' : 'stretch' }}>
          <View style={{ flex: 1 }}>
            <Eyebrow>404</Eyebrow>
            <Heading level={1}>Nothing to fix here.</Heading>
            <Body style={{ marginTop: 16 }}>
              This page doesn't exist, so Rasmus has clocked off for a float. The workshop is still open, and the coffee's
              still on.
            </Body>
            <View style={{ marginTop: 28 }}>
              <Button href="/" label="Back to the workshop" />
            </View>
          </View>
          <Photo
            source={require('../../assets/images/404-pool.jpg')}
            alt="Rasmus floating in a pool on an inflatable"
            position="bottom"
            style={{ flex: 1, minHeight: isWide ? 560 : 420 }}
          />
        </View>
      </Container>
    </Page>
  );
}
