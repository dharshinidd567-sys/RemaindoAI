import React from 'react';
import { View, Text } from 'react-native';
import styles from './RemindersScreen.styles';
import type { RemindersScreenProps } from './RemindersScreen.types';

export default function RemindersScreen({}: RemindersScreenProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reminders</Text>
      <Text style={styles.subtitle}>Create and manage the reminders that keep your life moving.</Text>
    </View>
  );
}

