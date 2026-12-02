import { useEffect } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import type { LayoutChangeEvent } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import type { TabLayout } from './useTabBarAnimation';

const AnimatedIonicons = Animated.createAnimatedComponent(Ionicons);

const ACTIVE_COLOR = '#1d4ed8';
const INACTIVE_COLOR = '#94a3b8';

// Подпрыгивание иконки: пружинка с лёгким overshoot
const FOCUS_SPRING = { damping: 12, stiffness: 220, mass: 0.6 };
const PRESS_IN_DURATION = 120;
const PRESS_OUT_DURATION = 220;

type IoniconsName = Extract<keyof typeof Ionicons.glyphMap, string>;

type TabItemProps = {
  label: string;
  icon: IoniconsName;
  focused: boolean;
  onPress: () => void;
  onLongPress: () => void;
  onLayout: (layout: TabLayout) => void;
};

export default function TabItem({
  label,
  icon,
  focused,
  onPress,
  onLongPress,
  onLayout,
}: TabItemProps) {
  const focusProgress = useSharedValue(focused ? 1 : 0);
  const pressProgress = useSharedValue(0);

  useEffect(() => {
    focusProgress.value = withSpring(focused ? 1 : 0, FOCUS_SPRING);
  }, [focused, focusProgress]);

  const iconName = focused ? icon : (`${icon}-outline` as IoniconsName);

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: interpolate(focusProgress.value, [0, 1], [0, -4]) }],
  }));

  const iconProps = useAnimatedProps(() => ({
    color: interpolateColor(focusProgress.value, [0, 1], [INACTIVE_COLOR, ACTIVE_COLOR]),
  }));

  const labelStyle = useAnimatedStyle(() => ({
    color: interpolateColor(focusProgress.value, [0, 1], [INACTIVE_COLOR, ACTIVE_COLOR]),
  }));

  const pressStyle = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(pressProgress.value, [0, 1], [1, 0.92]) }],
  }));

  // Reanimated shared values мутабельны by design — правило react-hooks/immutability
  // здесь ложноположительное
  const handlePressIn = () => {
    // eslint-disable-next-line react-hooks/immutability
    pressProgress.value = withTiming(1, { duration: PRESS_IN_DURATION });
  };

  const handlePressOut = () => {
    // eslint-disable-next-line react-hooks/immutability
    pressProgress.value = withTiming(0, { duration: PRESS_OUT_DURATION });
  };

  const handleLayout = (event: LayoutChangeEvent) => {
    const { x, width } = event.nativeEvent.layout;
    onLayout({ x, width });
  };

  return (
    <Pressable
      style={styles.container}
      onPress={onPress}
      onLongPress={onLongPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onLayout={handleLayout}
      accessibilityRole="button"
      accessibilityState={focused ? { selected: true } : {}}>
      <Animated.View style={[styles.content, pressStyle]}>
        <Animated.View style={iconStyle}>
          <AnimatedIonicons name={iconName} size={24} animatedProps={iconProps} />
        </Animated.View>
        <Animated.Text style={[styles.label, labelStyle]}>{label}</Animated.Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    gap: 2,
  },
  label: {
    fontSize: 11,
    fontWeight: '500',
  },
});
