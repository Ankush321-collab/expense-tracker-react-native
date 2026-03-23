import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type ProfileProps = {
  balance: number;
  income: number;
  expense: number;
};

function formatCurrency(value: number) {
  return `$${value.toFixed(2)}`;
}

export default function Profile({ balance, income, expense }: ProfileProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const palette = Colors[colorScheme];

  return (
    <ThemedView style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.border }]}>
      <ThemedText style={[styles.title, { fontFamily: Fonts.rounded }]}>Monthly Snapshot</ThemedText>
      <ThemedText style={[styles.balance, { color: balance >= 0 ? '#059669' : '#DC2626' }]}>
        {formatCurrency(balance)}
      </ThemedText>
      <View style={styles.metricsRow}>
        <View style={[styles.metric, { backgroundColor: palette.accentSoft }]}>
          <ThemedText style={styles.metricLabel}>Income</ThemedText>
          <ThemedText style={[styles.metricValue, { color: '#059669' }]}>{formatCurrency(income)}</ThemedText>
        </View>
        <View style={[styles.metric, { backgroundColor: palette.accentSoft }]}>
          <ThemedText style={styles.metricLabel}>Expense</ThemedText>
          <ThemedText style={[styles.metricValue, { color: '#DC2626' }]}>{formatCurrency(expense)}</ThemedText>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 14,
    gap: 8,
  },
  title: {
    fontSize: 22,
    lineHeight: 26,
  },
  balance: {
    fontSize: 32,
    fontWeight: '800',
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  metric: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    gap: 4,
  },
  metricLabel: {
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.9,
    fontWeight: '700',
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '700',
  },
});