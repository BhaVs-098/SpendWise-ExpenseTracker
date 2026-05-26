import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '../../theme';

type ExpenseItemProps = {
  title: string;
  amount: number;
  category: string;
  date: string;
};
const categoryIcons: Record<string, string> = {

  Food: '🍕',

  Transport: '🚕',

  Groceries: '🛒',

  Shopping: '🛍️',

  Entertainment: '🎬',
};
const ExpenseItem = ({
  title,
  amount,
  category,
  date,
}: ExpenseItemProps) => {
    return (

  <View style={styles.container}>
    <View style={styles.leftSection}>
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>
          {categoryIcons[category]}
        </Text>
      </View>
      <View>
        <Text style={styles.title}>
          {title}
        </Text>
        <Text style={styles.date}>
          {date}
        </Text>
      </View>
    </View>
    <Text style={styles.amount}>
      -₹{amount}
    </Text>
  </View>
);
}
export default ExpenseItem;
const styles = StyleSheet.create({

  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    borderRadius: 18,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#2A2142',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  icon: {
    fontSize: 22,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.body,
    fontWeight: '600',
  },
  date: {
    marginTop: 4,
    color: COLORS.textMuted,
    fontSize: TYPOGRAPHY.small,
  },
  amount: {
    color: COLORS.danger,
    fontSize: TYPOGRAPHY.body,
    fontWeight: '700',
  },
});
