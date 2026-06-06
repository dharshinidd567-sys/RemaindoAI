import React from 'react';
import { View, Text } from 'react-native';
import styles from './AIAssistantScreen.styles';
import type { AIAssistantScreenProps } from './AIAssistantScreen.types';

export default function AIAssistantScreen({}: AIAssistantScreenProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>AI Assistant</Text>
      <Text style={styles.subtitle}>Ask RemindAI for reminders, insights, and smart suggestions.</Text>
    </View>
  );
}

