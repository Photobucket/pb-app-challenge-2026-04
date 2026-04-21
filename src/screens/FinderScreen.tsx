import { StyleSheet, Text, View } from 'react-native';
import { tokens } from '../theme/tokens';

export function FinderScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Finder</Text>
      <Text style={styles.body}>FaceFinder results will live here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: tokens.colors.background,
    padding: tokens.spacing.md,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: tokens.colors.text,
    marginBottom: tokens.spacing.sm,
  },
  body: {
    fontSize: 16,
    color: tokens.colors.textMuted,
  },
});
