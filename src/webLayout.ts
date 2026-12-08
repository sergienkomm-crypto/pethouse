import { Platform, useWindowDimensions, type ViewStyle } from 'react-native';

export const WEB_APP_MAX_WIDTH = 393;

export const webAppColumn: ViewStyle | undefined = Platform.OS === 'web'
  ? { width: '100%', maxWidth: WEB_APP_MAX_WIDTH, alignSelf: 'center' }
  : undefined;

export function useAppWindowDimensions() {
  const dimensions = useWindowDimensions();
  return Platform.OS === 'web'
    ? { ...dimensions, width: Math.min(dimensions.width, WEB_APP_MAX_WIDTH) }
    : dimensions;
}
