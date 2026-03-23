import AsyncStorage from '@react-native-async-storage/async-storage';
import { Link } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';

import Profile from '@/pages/profile';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const STORAGE_KEY = 'expense-tracker-transactions-v1';

type TransactionType = 'income' | 'expense';

type Transaction = {
  id: string;
  amount: number;
  category: string;
  type: TransactionType;
  note: string;
  date: string;
};

const categories = ['Food', 'Travel', 'Shopping', 'Bills', 'Health', 'Salary', 'Freelance', 'Other'];

function formatCurrency(value: number) {
  return `$${value.toFixed(2)}`;
}

export default function Index() {
  const colorScheme = useColorScheme() ?? 'light';
  const palette = Colors[colorScheme];

  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [type, setType] = useState<TransactionType>('expense');
  const [category, setCategory] = useState('Food');

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!raw) {
          return;
        }
        const parsed = JSON.parse(raw) as Transaction[];
        if (Array.isArray(parsed)) {
          setTransactions(parsed);
        }
      })
      .catch(() => {
        setTransactions([]);
      });
  }, []);

  const totals = useMemo(() => {
    let income = 0;
    let expense = 0;

    for (const item of transactions) {
      if (item.type === 'income') {
        income += item.amount;
      } else {
        expense += item.amount;
      }
    }

    return {
      income,
      expense,
      balance: income - expense,
    };
  }, [transactions]);

  const monthlyCategoryTotals = useMemo(() => {
    const currentMonth = new Date().toISOString().slice(0, 7);
    const grouped: Record<string, number> = {};

    for (const item of transactions) {
      if (item.type !== 'expense' || !item.date.startsWith(currentMonth)) {
        continue;
      }
      grouped[item.category] = (grouped[item.category] ?? 0) + item.amount;
    }

    const rows = Object.entries(grouped)
      .map(([label, value]) => ({ label, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);

    return rows;
  }, [transactions]);

  const maxChart = Math.max(...monthlyCategoryTotals.map((item) => item.value), 1);

  const addTransaction = async () => {
    const parsedAmount = Number(amount);

    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      return;
    }

    const tx: Transaction = {
      id: `${Date.now()}`,
      amount: parsedAmount,
      category,
      type,
      note: note.trim(),
      date: new Date().toISOString(),
    };

    const next = [tx, ...transactions];
    setTransactions(next);
    setAmount('');
    setNote('');

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const clearAll = async () => {
    setTransactions([]);
    await AsyncStorage.removeItem(STORAGE_KEY);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: palette.background }]}
      behavior={Platform.select({ ios: 'padding', default: undefined })}>
      <ScrollView contentContainerStyle={styles.content}>
        <ThemedView style={styles.titleBlock}>
          <ThemedText style={[styles.kicker, { color: palette.tint }]}>Expense Tracker</ThemedText>
          <ThemedText type="title" style={[styles.title, { fontFamily: Fonts.rounded }]}>
            Money moves, organized.
          </ThemedText>
          <ThemedText style={{ color: palette.mutedText }}>
            Add income and expenses, categorize them, and view your monthly spending report.
          </ThemedText>
          <View style={styles.navRow}>
            <Link href="/details" asChild>
              <Pressable style={[styles.navButton, { backgroundColor: palette.tint }]}>
                <ThemedText style={styles.navButtonText}>Go to Details Page</ThemedText>
              </Pressable>
            </Link>
          </View>
        </ThemedView>

        <Profile balance={totals.balance} income={totals.income} expense={totals.expense} />

        <ThemedView style={[styles.formCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Add transaction
          </ThemedText>

          <View style={styles.row}>
            <Pressable
              style={[
                styles.typePill,
                {
                  backgroundColor: type === 'expense' ? '#DC2626' : palette.accentSoft,
                },
              ]}
              onPress={() => setType('expense')}>
              <ThemedText style={[styles.typeText, { color: type === 'expense' ? '#FFFFFF' : palette.text }]}>Expense</ThemedText>
            </Pressable>
            <Pressable
              style={[
                styles.typePill,
                {
                  backgroundColor: type === 'income' ? '#059669' : palette.accentSoft,
                },
              ]}
              onPress={() => setType('income')}>
              <ThemedText style={[styles.typeText, { color: type === 'income' ? '#FFFFFF' : palette.text }]}>Income</ThemedText>
            </Pressable>
          </View>

          <TextInput
            value={amount}
            onChangeText={setAmount}
            keyboardType="decimal-pad"
            placeholder="Amount"
            placeholderTextColor={palette.mutedText}
            style={[styles.input, { borderColor: palette.border, color: palette.text }]}
          />

          <TextInput
            value={note}
            onChangeText={setNote}
            placeholder="Note (optional)"
            placeholderTextColor={palette.mutedText}
            style={[styles.input, { borderColor: palette.border, color: palette.text }]}
          />

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryRow}>
            {categories.map((item) => (
              <Pressable
                key={item}
                onPress={() => setCategory(item)}
                style={[
                  styles.categoryPill,
                  {
                    backgroundColor: category === item ? palette.tint : palette.accentSoft,
                  },
                ]}>
                <ThemedText style={[styles.categoryText, { color: category === item ? '#FFFFFF' : palette.text }]}>
                  {item}
                </ThemedText>
              </Pressable>
            ))}
          </ScrollView>

          <Pressable style={[styles.primaryButton, { backgroundColor: palette.tint }]} onPress={addTransaction}>
            <ThemedText style={styles.primaryButtonText}>Save transaction</ThemedText>
          </Pressable>
        </ThemedView>

        <ThemedView style={[styles.chartCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <View style={styles.chartHeader}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Monthly report
            </ThemedText>
            <Pressable onPress={clearAll}>
              <ThemedText type="link" style={{ fontSize: 14 }}>
                Clear data
              </ThemedText>
            </Pressable>
          </View>

          {monthlyCategoryTotals.length === 0 ? (
            <ThemedText style={{ color: palette.mutedText }}>
              Add expenses this month to see category chart data.
            </ThemedText>
          ) : (
            <View style={styles.chartWrap}>
              {monthlyCategoryTotals.map((item) => (
                <View key={item.label} style={styles.chartRow}>
                  <ThemedText style={styles.chartLabel}>{item.label}</ThemedText>
                  <View style={[styles.chartTrack, { backgroundColor: palette.accentSoft }]}>
                    <View
                      style={[
                        styles.chartFill,
                        {
                          backgroundColor: palette.tint,
                          width: `${(item.value / maxChart) * 100}%`,
                        },
                      ]}
                    />
                  </View>
                  <ThemedText style={styles.chartValue}>{formatCurrency(item.value)}</ThemedText>
                </View>
              ))}
            </View>
          )}
        </ThemedView>

        <ThemedView style={[styles.listCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Recent transactions
          </ThemedText>

          {transactions.length === 0 ? (
            <ThemedText style={{ color: palette.mutedText }}>
              No transactions yet. Add one above.
            </ThemedText>
          ) : (
            transactions.slice(0, 8).map((item) => (
              <View key={item.id} style={[styles.transactionRow, { borderBottomColor: palette.border }]}>
                <View style={styles.transactionInfo}>
                  <ThemedText type="defaultSemiBold">{item.category}</ThemedText>
                  <ThemedText style={{ color: palette.mutedText }}>
                    {item.note || 'No note'}
                  </ThemedText>
                </View>
                <ThemedText
                  style={{
                    color: item.type === 'income' ? '#059669' : '#DC2626',
                    fontWeight: '700',
                  }}>
                  {item.type === 'income' ? '+' : '-'} {formatCurrency(item.amount)}
                </ThemedText>
              </View>
            ))
          )}
        </ThemedView>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 60,
    gap: 14,
  },
  titleBlock: {
    gap: 8,
  },
  kicker: {
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontWeight: '700',
    fontSize: 12,
  },
  title: {
    fontSize: 34,
    lineHeight: 38,
  },
  navRow: {
    marginTop: 8,
  },
  navButton: {
    borderRadius: 12,
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  navButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  formCard: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 14,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 22,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  typePill: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  typeText: {
    fontWeight: '700',
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  categoryRow: {
    gap: 8,
  },
  categoryPill: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  categoryText: {
    fontWeight: '600',
  },
  primaryButton: {
    borderRadius: 14,
    alignItems: 'center',
    paddingVertical: 12,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
  chartCard: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 14,
    gap: 12,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  chartWrap: {
    gap: 10,
  },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  chartLabel: {
    width: 72,
    fontSize: 13,
  },
  chartTrack: {
    flex: 1,
    height: 10,
    borderRadius: 999,
    overflow: 'hidden',
  },
  chartFill: {
    height: '100%',
    borderRadius: 999,
  },
  chartValue: {
    width: 78,
    textAlign: 'right',
    fontSize: 13,
    fontWeight: '600',
  },
  listCard: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 14,
    gap: 12,
  },
  transactionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 10,
    borderBottomWidth: 1,
  },
  transactionInfo: {
    flex: 1,
    paddingRight: 10,
  },
});
