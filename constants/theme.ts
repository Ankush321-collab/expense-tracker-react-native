/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

const tintColorLight = '#0E7490';
const tintColorDark = '#6EE7F9';

export const Colors = {
  light: {
    text: '#112533',
    background: '#F5F7F4',
    surface: '#FFFFFF',
    mutedText: '#4D6470',
    border: '#D6E0E3',
    accentSoft: '#CFE8EF',
    tint: tintColorLight,
    icon: '#6D7F86',
    tabIconDefault: '#6D7F86',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#E8F1F4',
    background: '#0E171B',
    surface: '#16242A',
    mutedText: '#9DB2BC',
    border: '#25404B',
    accentSoft: '#1D3A44',
    tint: tintColorDark,
    icon: '#8FA5AF',
    tabIconDefault: '#8FA5AF',
    tabIconSelected: tintColorDark,
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'sans-serif',
    serif: 'serif',
    rounded: 'sans-serif-medium',
    mono: 'monospace',
  },
  web: {
    sans: "'Avenir Next', 'Segoe UI', Tahoma, sans-serif",
    serif: "'Iowan Old Style', 'Palatino Linotype', Palatino, serif",
    rounded: "'Avenir Next Rounded', 'Trebuchet MS', Verdana, sans-serif",
    mono: "'IBM Plex Mono', 'Cascadia Mono', Consolas, monospace",
  },
});
