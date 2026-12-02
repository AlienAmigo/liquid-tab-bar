import { StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import type { IndicatorProps } from './types';

const HEIGHT = 32;
// Иконка таба: paddingVertical 10 + половина иконки 12 = центр на 22px от верха
const TOP = 22 - HEIGHT / 2;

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
    height: HEIGHT,
    borderRadius: HEIGHT / 2,
    backgroundColor: '#dbeafe',
  },
});
