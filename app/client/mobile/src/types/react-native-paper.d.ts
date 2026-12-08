import 'react-native-paper';

declare module 'react-native-paper' {
  interface MD3Colors {
    // Set on the light and dark themes in App.tsx. Stock MD3Colors does not include it.
    name: 'light' | 'dark';
  }
}
