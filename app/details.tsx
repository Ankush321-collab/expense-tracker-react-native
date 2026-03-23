import { Link, router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function DetailsScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const palette = Colors[colorScheme];

  return (
    <ThemedView style={[styles.container, { backgroundColor: palette.background }]}>
      <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.border }]}>
        <ThemedText style={[styles.title, { fontFamily: Fonts.rounded }]}>Another Page</ThemedText>
        <ThemedText style={{ color: palette.mutedText }}>
          This page shows navigation working. You can go back or jump straight to Home.
        </ThemedText>

        <View style={styles.actions}>
          <Pressable style={[styles.button, { backgroundColor: palette.tint }]} onPress={() => router.back()}>
            <ThemedText style={styles.buttonText}>Back</ThemedText>
          </Pressable>

          <Link href="/" asChild>
            <Pressable style={[styles.button, { backgroundColor: '#059669' }]}>
              <ThemedText style={styles.buttonText}>Go Home</ThemedText>
            </Pressable>
          </Link>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 18,
    gap: 12,
  },
  title: {
    fontSize: 30,
    lineHeight: 34,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 6,
  },
  button: {
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
