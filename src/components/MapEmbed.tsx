import { View } from 'react-native';

import { links } from '../content/site';
import { colors } from '../theme';
import { Button } from './ui';

// Native fallback: no iframe, so open the map app instead.
export function MapEmbed() {
  return (
    <View style={{ backgroundColor: colors.paperDeep, padding: 32, alignItems: 'center' }}>
      <Button href={links.map} label="Open in Maps" variant="outline" external />
    </View>
  );
}
