import React from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';

export default function About() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#000' : '#fff' }]}>
      <Text style={[styles.title, { color: isDark ? '#fff' : '#000' }]}>
        About Our App
      </Text>
      <Text style={[styles.text, { color: isDark ? '#ccc' : '#666' }]}>
        This is a sample React Native app built with Expo and featuring both 
        tab navigation and drawer navigation.
      </Text>
      <Text style={[styles.text, { color: isDark ? '#ccc' : '#666' }]}>
        Version 1.0.0
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 15,
    textAlign: 'center',
  },
});