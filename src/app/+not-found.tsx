import { View } from 'react-native';

import { Page } from '../components/Page';
import { Body, Button, Container, Heading } from '../components/ui';

export default function NotFound() {
  return (
    <Page title="Page not found" path="/404" description="This page doesn't exist.">
      <Container style={{ paddingVertical: 120 }}>
        <Heading level={1}>Wrong turn.</Heading>
        <Body style={{ marginTop: 16 }}>This page doesn't exist, but the coffee's still on.</Body>
        <View style={{ marginTop: 28 }}>
          <Button href="/" label="Back to the workshop" />
        </View>
      </Container>
    </Page>
  );
}
