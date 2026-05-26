import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, SPACING, TYPOGRAPHY } from '../../theme';

type BalanceCardProps = {
  balance: number;
  income: number;
  expenses: number;
};

const BalanceCard = ({ balance, income, expenses }: BalanceCardProps) => {
  return (
    <LinearGradient
      colors={[COLORS.primaryGradientStart, COLORS.primaryGradientEnd]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <Text style={styles.balanceLabel}>Total Balance</Text>
      <Text style={styles.balanceAmount}>₹{balance}</Text>
      <View style={styles.statsRow}>
        <View>
          <Text style={styles.statLabel}>Income</Text>
          <Text style={styles.incomeText}>↑ ₹{income}</Text>
        </View>
        <View>
          <Text style={styles.statLabel}>Expenses</Text>
          <Text style={styles.expenseText}>↓ ₹{expenses}</Text>
        </View>
      </View>
    </LinearGradient>
  );
};
export default BalanceCard;
const styles = StyleSheet.create({
  card: {
    marginTop: SPACING.xl,
    padding: SPACING.lg,
    borderRadius: 28,
  },
  balanceLabel: {
    color: '#0D1B2A',
    fontSize: TYPOGRAPHY.body,
  },
  balanceAmount: {
    marginTop: SPACING.md,
    color: '#03121A',
    fontSize: 42,
    fontWeight: '700',
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: SPACING.xl,
    gap: SPACING.xl,
  },
  statLabel: {
    color: '#0D1B2A',
    fontSize: TYPOGRAPHY.small,
  },
  incomeText: {
    marginTop: SPACING.xs,
    color: '#03121A',
    fontSize: TYPOGRAPHY.body,
    fontWeight: '600',
  },
  expenseText: {
    marginTop: SPACING.xs,
    color: '#03121A',
    fontSize: TYPOGRAPHY.body,
    fontWeight: '600',
  },
});
