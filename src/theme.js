import { useWindowDimensions } from 'react-native';

export const colors = {
  primary: '#000000',
  onPrimary: '#ffffff',
  sky: '#00a6f4',
  skyDeep: '#00598a',
  skyTint: '#e6f8ff',
  skyLine: '#74d4ff',
  pink: '#f6339a',
  fuchsia: '#e12afb',
  canvas: '#ffffff',
  canvasSoft: '#fafafa',
  ink: '#030712',
  inkBody: '#364153',
  inkMuted: '#4a5565',
  inkSoft: '#6a7282',
  inkFaint: '#99a1af',
  hairline: '#f2f2f3',
  hairlineStrong: '#d9dadc',
  surfaceChip: '#ededee',
  codeRaised: '#1c202a',
  tagSky: '#e1f4fb',
  tagPink: '#faeaf3',
  tagGrey: '#f0f0f2',
};

export const fonts = {
  sans: '"Inter Variable", Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
  mono: '"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
};

export const space = { xxs: 4, xs: 8, sm: 12, md: 16, lg: 20, xl: 32, xxl: 40, section: 96 };

export const radius = { sm: 6, md: 8, lg: 12, xl: 16, pill: 32, full: 9999 };

export function useBreakpoint() {
  const { width } = useWindowDimensions();
  const isMobile = width < 640;
  const isTablet = width >= 640 && width < 1024;
  return { width, isMobile, isTablet, isDesktop: width >= 1024 };
}
