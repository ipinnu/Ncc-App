import { useAppStore } from '@store/appStore';
import { getColors, type AppColors } from '@constants/theme';

export const useColors = (): AppColors => {
  const scheme = useAppStore((s) => s.colorScheme);
  return getColors(scheme);
};
