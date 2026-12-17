import { OpenSans_400Regular, OpenSans_500Medium, OpenSans_600SemiBold } from '@expo-google-fonts/open-sans';
import { useFonts } from 'expo-font';
import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  // Render right away (system font until these load) so the static HTML has full content.
  useFonts({
    'PPModelSans-Light': require('../../assets/fonts/PPModelSans-Light.woff2'),
    'PPModelSans-Book': require('../../assets/fonts/PPModelSans-Book.woff2'),
    'PPModelSans-Medium': require('../../assets/fonts/PPModelSans-Medium.woff2'),
    'PPModelMono-Light': require('../../assets/fonts/PPModelMono-Light.woff2'),
    OpenSans_400Regular,
    OpenSans_500Medium,
    OpenSans_600SemiBold,
  });

  return (
    <>
      <StatusBar style="light" />
      <Slot />
    </>
  );
}
