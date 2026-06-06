import React from 'react';
import { View, Text } from 'react-native';
import styles from './DashboardScreen.styles';
import type { DashboardScreenProps } from './DashboardScreen.types';

export default function DashboardScreen({}: DashboardScreenProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <Text style={styles.subtitle}>Your daily overview, habits, and reminders in one place.</Text>
    </View>
  );
}