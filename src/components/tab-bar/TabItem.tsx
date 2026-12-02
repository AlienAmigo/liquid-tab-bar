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
import { TAB_BAR_CONFIG } from './config';
import type { TabLayout } from './useTabBarAnimation';

const AnimatedIonicons = Animated.createAnimatedComponent(Ionicons);

const {
  iconSize,
  contentPaddingVertical,
  contentGap,
  labelFontSize,
  activeColor,
  inactiveColor,
  focusSpring,
  iconLift,
  pressScale,
  pressInDuration,
  pressOutDuration,
} = TAB_BAR_CONFIG.tabItem;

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
    focusProgress.value = withSpring(focused ? 1 : 0, focusSpring);
  }, [focused, focusProgress]);

  const iconName = focused ? icon : (`${icon}-outline` as IoniconsName);

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: interpolate(focusProgress.value, [0, 1], [0, -iconLift]) }],
  }));

  const iconProps = useAnimatedProps(() => ({
    color: interpolateColor(focusProgress.value, [0, 1], [inactiveColor, activeColor]),
  }));

  const labelStyle = useAnimatedStyle(() => ({
    color: interpolateColor(focusProgress.value, [0, 1], [inactiveColor, activeColor]),
  }));

  const pressStyle = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(pressProgress.value, [0, 1], [1, pressScale]) }],
  }));

  // Reanimated shared values мутабельны by design — правило react-hooks/immutability
  // здесь ложноположительное
  const handlePressIn = () => {
    // eslint-disable-next-line react-hooks/immutability
    pressProgress.value = withTiming(1, { duration: pressInDuration });
  };

  const handlePressOut = () => {
    // eslint-disable-next-line react-hooks/immutability
    pressProgress.value = withTiming(0, { duration: pressOutDuration });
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
          <AnimatedIonicons name={iconName} size={iconSize} animatedProps={iconProps} />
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
    paddingVertical: contentPaddingVertical,
    gap: contentGap,
  },
  label: {
    fontSize: labelFontSize,
    fontWeight: '500',
  },
});
