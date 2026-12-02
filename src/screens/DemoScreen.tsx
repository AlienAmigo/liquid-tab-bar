import { StyleSheet, Text, View } from 'react-native';

const TITLE_COLOR = '#0f172a';

type DemoScreenProps = {
  title: string;
  backgroundColor: string;
};

export default function DemoScreen({ title, backgroundColor }: DemoScreenProps) {
  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
    color: TITLE_COLOR,
  },
});
