/**
 * Единый конфиг таб-бара: все размеры, цвета и параметры анимаций.
 * Никаких магических чисел в компонентах.
 */
export const TAB_BAR_CONFIG = {
  bar: {
    backgroundColor: '#ffffff',
    borderColor: '#e2e8f0',
    /** Минимальный нижний отступ, если safe-area инсет меньше */
    minBottomPadding: 8,
  },
  indicator: {
    width: 56,
    height: 32,
    color: '#dbeafe',
    /** Пружинка перелёта: damping 15 / stiffness 160 — упруго, но без долгого затухания */
    spring: { damping: 15, stiffness: 160, mass: 0.8 },
    /** Максимальное растяжение в полёте (доля от ширины) */
    maxStretch: 0.3,
    /** Дистанция до цели (px), на которой растяжение достигает максимума */
    stretchDistance: 250,
  },
  tabItem: {
    iconSize: 24,
    contentPaddingVertical: 10,
    contentGap: 2,
    labelFontSize: 11,
    activeColor: '#1d4ed8',
    inactiveColor: '#94a3b8',
    /** Пружинка подпрыгивания иконки: overshoot даёт «отскок» */
    focusSpring: { damping: 12, stiffness: 220, mass: 0.6 },
    /** На сколько иконка поднимается в активном состоянии (px) */
    iconLift: 4,
    /** Масштаб содержимого при нажатии */
    pressScale: 0.92,
    pressInDuration: 120,
    pressOutDuration: 220,
  },
} as const;
