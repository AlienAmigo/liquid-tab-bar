import { useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import TabItem from './TabItem';
import BubbleIndicator from './indicators/BubbleIndicator';
import { TAB_BAR_CONFIG } from './config';
import { useTabBarAnimation } from './useTabBarAnimation';
import type { TabLayout } from './useTabBarAnimation';

type IoniconsName = Extract<keyof typeof Ionicons.glyphMap, string>;

const TAB_ICONS: Record<string, IoniconsName> = {
  Home: 'home',
  Search: 'search',
  Favorites: 'heart',
  Profile: 'person',
};

const { backgroundColor, borderColor, minBottomPadding } = TAB_BAR_CONFIG.bar;
const { width: indicatorWidth } = TAB_BAR_CONFIG.indicator;

export default function TabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const [tabLayouts, setTabLayouts] = useState<(TabLayout | null)[]>([]);

  const { x, scale } = useTabBarAnimation(state.index, tabLayouts);

  const handleTabLayout = useCallback((index: number, layout: TabLayout) => {
    setTabLayouts((prev) => {
      const current = prev[index];
      if (current && current.x === layout.x && current.width === layout.width) {
        return prev;
      }
      const next = [...prev];
      next[index] = layout;
      return next;
    });
  }, []);

  const indicatorVisible = tabLayouts[state.index] != null;

  return (
    <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, minBottomPadding) }]}>
      {indicatorVisible && <BubbleIndicator x={x} scale={scale} width={indicatorWidth} />}
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const icon = TAB_ICONS[route.name] ?? 'ellipse';

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!focused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        const onLongPress = () => {
          navigation.emit({ type: 'tabLongPress', target: route.key });
        };

        return (
          <TabItem
            key={route.key}
            label={route.name}
            icon={icon}
            focused={focused}
            onPress={onPress}
            onLongPress={onLongPress}
            onLayout={(layout) => handleTabLayout(index, layout)}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: borderColor,
  },
});
