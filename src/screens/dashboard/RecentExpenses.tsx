import React from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import ExpenseItem from './ExpenseItem';
import { COLORS, SPACING, TYPOGRAPHY } from '../../theme';

type Expense = {
  id: number;
  name: string;
  amount: number;
  category: string;
  date: string;
};

type RecentExpensesProps = {
  expenses: Expense[];
};

const RecentExpenses = ({ expenses }: RecentExpensesProps) => {
  const recentExpenses = expenses.slice(0, 3);
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>Recent Expenses</Text>

        <TouchableOpacity>
          <Text style={styles.seeAll}>See All →</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={recentExpenses}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <ExpenseItem
            title={item.name}
            amount={item.amount}
            category={item.category}
            date={item.date}
          />
        )}
        scrollEnabled={false}
      />
    </View>
  );
};
export default RecentExpenses;
const styles = StyleSheet.create({
  container: {
    marginTop: SPACING.xl,
  },

  headerRow: {
    flexDirection: 'row',

    justifyContent: 'space-between',

    alignItems: 'center',

    marginBottom: SPACING.lg,
  },

  sectionTitle: {
    color: COLORS.textPrimary,

    fontSize: TYPOGRAPHY.subheading,

    fontWeight: '700',
  },

  seeAll: {
    color: COLORS.success,

    fontSize: TYPOGRAPHY.body,

    fontWeight: '600',
  },
});
