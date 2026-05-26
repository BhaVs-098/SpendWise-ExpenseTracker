import React from 'react';
import { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, View } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '../../theme';
import Header from './Header';
import BalanceCard from './BalanceCard';
import RecentExpenses from './RecentExpenses';
import { getUser } from '../../storage/authStorage';
type Profile = {
  fullName: string;
  email: string;
  income: number;
};
type Expense = {
  id: number;
  name: string;
  amount: number;
  category: string;
  date: string;
};
const DashboardScreen = () => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  useEffect(() => {
    const fetchDashboardData = async () => {
      const currentUser = getUser();

      setProfile(currentUser);

      if (currentUser?.email === 'john@email.com') {
        try {
          const response = await fetch('http://10.0.2.2:3001/expenses');

          const data = await response.json();

          setExpenses(data);
        } catch (error) {
          console.log('Expenses fetch error:', error);
        }
      } else {
        setExpenses([]);
      }
    };

    fetchDashboardData();
  }, []);
  const totalExpenses = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0,
  );

  const totalBalance = profile ? profile.income - totalExpenses : 0;
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {profile && <Header fullName={profile.fullName} />}
        {profile && (
          <BalanceCard
            balance={totalBalance}
            income={profile.income}
            expenses={totalExpenses}
          />
        )}
        <RecentExpenses expenses={expenses} />
      </View>
    </SafeAreaView>
  );
};
export default DashboardScreen;
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
  },
  text: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.heading,
    marginTop: SPACING.xl,
  },
});
