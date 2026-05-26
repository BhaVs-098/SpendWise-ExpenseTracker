import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { COLORS, SPACING, TYPOGRAPHY } from '../../theme';

type HeaderProps = {
  fullName: string;
};

const Header = ({ fullName }: HeaderProps) => {
  const initials = fullName
    .split(' ')
    .map(name => name[0])
    .join('')
    .toUpperCase();
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.greeting}>Good Morning</Text>
        <Text style={styles.username}>{fullName}</Text>
      </View>
      <View style={styles.avatarContainer}>
        <Text style={styles.avatarText}>{initials}</Text>
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.lg,
  },

  greeting: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.body,
  },

  username: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.heading,
    fontWeight: '700',

    marginTop: SPACING.xs,
  },

  avatarContainer: {
    width: 52,
    height: 52,

    borderRadius: 26,

    backgroundColor: '#143D3A',

    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: COLORS.success,
    fontSize: TYPOGRAPHY.subheading,
    fontWeight: '700',
  },
});
