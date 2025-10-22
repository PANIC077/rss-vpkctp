import { useThemeStore } from '@/store/themeStore';
import colors from '@/constants/colors';

export function useAppTheme() {
  const { theme } = useThemeStore();
  
  return {
    theme,
    colors: colors[theme],
  };
}