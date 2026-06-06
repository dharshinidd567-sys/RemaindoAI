import React from 'react';
import { View, Text } from 'react-native';
import styles from './TasksScreen.styles';
import type { TasksScreenProps } from './TasksScreen.types';

export default function TasksScreen({}: TasksScreenProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tasks</Text>
      <Text style={styles.subtitle}>Track your to-dos, organize priorities, and stay on top of work.</Text>
    </View>
  );
}

