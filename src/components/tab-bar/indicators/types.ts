import type { SharedValue } from 'react-native-reanimated';

/**
 * Единый интерфейс индикаторов: BubbleIndicator (Reanimated) и
 * GooeyIndicator (Skia, этап 3) взаимозаменяемы — логика не трогается.
 */
export type IndicatorProps = {
  /** Центр активного таба по оси X (относительно контейнера таб-бара) */
  x: SharedValue<number>;
  /** Растяжение индикатора в полёте (scaleX) */
  scale: SharedValue<number>;
  /** Базовая ширина индикатора */
  width: number;
};
