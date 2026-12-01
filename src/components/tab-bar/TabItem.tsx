import { Pressable, StyleSheet, Text } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

type IoniconsName = Extract<keyof typeof Ionicons.glyphMap, string>;

type TabItemProps = {
  label: string;
  icon: IoniconsName;
  focused: boolean;
  onPress: () => void;
  onLongPress: () => void;
};

export default function TabItem({ label, icon, focused, onPress, onLongPress }: TabItemProps) {
  const color = focused ? '#1d4ed8' : '#94a3b8';
  const iconName = focused ? icon : (`${icon}-outline` as IoniconsName);

  return (
    <Pressable
      style={styles.container}
      onPress={onPress}
      onLongPress={onLongPress}
      accessibilityRole="button"
      accessibilityState={focused ? { selected: true } : {}}>
      <Ionicons name={iconName} size={24} color={color} />
      <Text style={[styles.label, { color }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
