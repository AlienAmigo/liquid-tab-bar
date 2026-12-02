import { StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { TAB_BAR_CONFIG } from '../config';
import type { IndicatorProps } from './types';

const { height, color } = TAB_BAR_CONFIG.indicator;
const { contentPaddingVertical, iconSize } = TAB_BAR_CONFIG.tabItem;

// Центрируем пузырь по иконке: padding контента + половина иконки — это центр иконки от верха
const TOP = contentPaddingVertical + iconSize / 2 - height / 2;

export default function BubbleIndicator({ x, scale, width }: IndicatorProps) {
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value - width / 2 }, { scaleX: scale.value }],
  }));

  return <Animated.View style={[styles.bubble, { width }, animatedStyle]} />;
}

const styles = StyleSheet.create({
  bubble: {
    position: 'absolute',
    top: TOP,
    height,
    borderRadius: height / 2,
    backgroundColor: color,
  },
});
