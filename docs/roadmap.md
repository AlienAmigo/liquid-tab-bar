# План: Liquid Tab Bar

Учебный проект по анимациям в React Native: кастомный таб-бар с «жидким» (gooey) индикатором.
Стек: **Expo SDK 58, React Native 0.88, Reanimated 4, Gesture Handler, React Navigation 7, Skia (этап 2)**.

---

## 0. Подготовка

- [x] Создать ветку **`feat/liquid-tab-bar`** от `master` (master остаётся «чистым шаблоном»)
- [x] Апгрейд до **Expo SDK 58**: `npm install expo@^58`, затем `npx expo install --fix`
- [x] Проверить и обновить версии пакетов под SDK 58 (reanimated, gesture-handler, screens, safe-area-context, navigation)
- [x] Исправить `babel.config.js`: плагин `react-native-reanimated/plugin` → удалён вовсе — в SDK 58 `babel-preset-expo` подключает worklets-плагин автоматически
- [x] Обновить ссылку на документацию в `AGENTS.md`: v54 → **v58** (`https://docs.expo.dev/versions/v58.0.0/`)
- [x] Smoke-тест: `npx tsc --noEmit` чисто, `npx expo-doctor` — 20/20 проверок
  - Бонусом исправлено: удалены устаревшие поля `newArchEnabled` и `edgeToEdgeEnabled`, splash переведён на конфиг-плагин `expo-splash-screen`

---

## 1. Каркас приложения

Цель: рабочая навигация с кастомным таб-баром без анимаций.

- [x] Структура `src/`:

```
src/
  screens/                    // 3–4 демо-экрана (Home, Search, Favorites, Profile)
  components/tab-bar/
    TabBar.tsx                // кастомный tabBar для React Navigation
    TabItem.tsx               // кнопка таба (иконка + label, onPress)
    useTabBarAnimation.ts     // хук с анимационной логикой (этап 2–3)
    indicators/
      BubbleIndicator.tsx     // этап 2: Reanimated + View
      GooeyIndicator.tsx      // этап 3: Skia gooey-капля
```

- [x] Bottom Tabs Navigator с пропом `tabBar={(props) => <TabBar {...props} />}`
- [x] Демо-экраны: минимальная разметка + цветной фон (чтобы смену табов было видно)
- [x] `TabBar`: разметка табов, обработка `tabPress`/`tabLongPress`, safe-area инсеты
  - Измерение ширин табов (`onLayout`) и передача layout-данных — перенесено в этап 2, когда появится индикатор
  - Дополнительно: установлены `@react-navigation/bottom-tabs` и `@expo/vector-icons`, ESLint мигрирован на flat-конфиг, исправлен `.prettierignore`

---

## 2. Этап 1 — анимированный индикатор (без Skia)

Цель: «плавающий» индикатор-пузырь на чистом Reanimated.

**Архитектурный принцип: логика ≠ рендер.** Вся математика в `useTabBarAnimation`, индикаторы — dumb-компоненты, читающие shared values через единый интерфейс:

```ts
type IndicatorProps = {
  x: SharedValue<number>;      // позиция по оси X
  scale: SharedValue<number>;  // «выпучивание» при перелёте
  width: number;               // базовая ширина индикатора
};
```

- [x] `useTabBarAnimation(activeIndex, tabLayouts)`:
  - `useSharedValue` для позиции/масштаба
  - `withSpring` при смене таба (damping 15 / stiffness 160 / mass 0.8 — упругий перелёт с затуханием)
  - растяжение через `useDerivedValue`: scaleX от дистанции до цели (max +30%), само возвращается к 1 по прибытии
- [x] `BubbleIndicator`: `Animated.View` + `useAnimatedStyle` (translateX, scaleX), единый `IndicatorProps` в `indicators/types.ts`
- [x] Анимация активного таба: иконка «подпрыгивает» (translateY на пружинке с overshoot), цвет иконки и label — `interpolateColor` (`useAnimatedProps` для Ionicons)
- [x] Жесты: реакция на нажатие (`pressProgress` — scale-down 0.92 через Pressable onPressIn/onPressOut)
  - Нюанс: мутации shared values в обработчиках требуют `eslint-disable react-hooks/immutability` (ложноположительное правило React Compiler)

Коммит: `feat: animated bubble indicator (Reanimated)`

**Критерий готовности:** индикатор плавно перелетает между табами с пружинкой, активный таб визуально отзывается.

---

## 3. Этап 2 — gooey-капля на Skia

Цель: настоящий «liquid»-эффект — капля, которая тянется и склеивается.

- [ ] Установка: `npx expo install @shopify/react-native-skia` (работает в Expo Go, dev build не нужен)
- [ ] `GooeyIndicator` — тот же `IndicatorProps`, рендер через Skia:
  - gooey-приём: круги/пути + blur + контрастный color-фильтр (склейка форм)
  - деформация пути при движении: «хвост» капли тянется по направлению движения от текущей скорости (shared value velocity)
  - возврат в круг с пружинкой по прибытию на таб
- [ ] Замена в `TabBar.tsx`: `<BubbleIndicator>` → `<GooeyIndicator>` (одна строка — логика не тронута)
- [ ] Полировка: цвета/тени/curve-настройки, 60 fps проверка

Коммит: `feat: gooey Skia indicator`

---

## 4. Финализация

- [ ] `docs/roadmap.md` (этот план) и краткий `README.md`: что изучено, скриншоты/gif
- [ ] Финальный lint + prettier, чистка неиспользуемого
- [ ] Мердж `feat/liquid-tab-bar` → `master`

---

## Что изучаем по ходу проекта

| Этап | Темы |
|---|---|
| 1 | кастомный `tabBar`, `onLayout`-измерения, React Navigation props |
| 2 | `useSharedValue`, `withSpring`/`withTiming`, `useAnimatedStyle`, интерполяции, жесты |
| 3 | Skia: Canvas, Path, фильтры (blur, color matrix), анимация путей от shared values |
