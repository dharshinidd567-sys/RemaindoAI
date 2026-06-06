import React from 'react';
import { View, Text } from 'react-native';
import styles from './SettingsScreen.styles';
import type { SettingsScreenProps } from './SettingsScreen.types';

export default function SettingsScreen({}: SettingsScreenProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <Text style={styles.subtitle}>Adjust your account, notifications, and app preferences.</Text>
    </View>
  );
}

