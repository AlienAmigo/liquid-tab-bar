import { useEffect, useRef } from 'react';
import { useDerivedValue, useSharedValue, withSpring } from 'react-native-reanimated';

export type TabLayout = {
  x: number;
  width: number;
};

// Пружинка с заметным, но быстро затухающим «жидким» перелётом
const SPRING_CONFIG = { damping: 15, stiffness: 160, mass: 0.8 };

// Максимальное растяжение индикатора в полёте (доля от ширины)
const MAX_STRETCH = 0.3;
// Дистанция (px), на которой растяжение достигает максимума
const STRETCH_DISTANCE = 250;

/**
 * Вся математика анимации таб-бара. Индикаторы — dumb-компоненты,
 * читающие shared values через IndicatorProps.
 */
export function useTabBarAnimation(activeIndex: number, tabLayouts: (TabLayout | null)[]) {
  const x = useSharedValue(0);
  const targetX = useSharedValue(0);
  const initialized = useRef(false);

  const activeLayout = tabLayouts[activeIndex];
  const layoutX = activeLayout?.x;
  const layoutWidth = activeLayout?.width;

  useEffect(() => {
    if (layoutX === undefined || layoutWidth === undefined) {
      return;
    }

    const center = layoutX + layoutWidth / 2;
    targetX.value = center;

    if (!initialized.current) {
      // Первое измерение — ставим индикатор сразу, без перелёта от левого края
      x.value = center;
      initialized.current = true;
    } else {
      x.value = withSpring(center, SPRING_CONFIG);
    }
  }, [layoutX, layoutWidth, x, targetX]);

  // Растяжение по направлению движения: чем дальше индикатор от цели, тем сильнее scaleX.
  // По прибытии дистанция → 0 и индикатор пружинит обратно в круг.
  const scale = useDerivedValue(() => {
    const distance = Math.abs(targetX.value - x.value);
    return 1 + Math.min(distance / STRETCH_DISTANCE, MAX_STRETCH);
  });

  return { x, scale };
}
