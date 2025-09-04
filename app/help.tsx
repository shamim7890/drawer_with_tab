import React from 'react';
import { View, Text, StyleSheet, ScrollView, useColorScheme } from 'react-native';

export default function Help() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: isDark ? '#000' : '#fff' }]}
      contentContainerStyle={styles.contentContainer}
    >
      <Text style={[styles.title, { color: isDark ? '#fff' : '#000' }]}>
        Help & Support
      </Text>
      
      <Text style={[styles.sectionTitle, { color: isDark ? '#fff' : '#000' }]}>
        Getting Started
      </Text>
      <Text style={[styles.text, { color: isDark ? '#ccc' : '#666' }]}>
        • Use the tabs at the bottom to navigate between Home, Profile, and Settings
      </Text>
      <Text style={[styles.text, { color: isDark ? '#ccc' : '#666' }]}>
        • Open the drawer by swiping from the left edge or tapping the menu button
      </Text>
      
      <Text style={[styles.sectionTitle, { color: isDark ? '#fff' : '#000' }]}>
        Navigation
      </Text>
      <Text style={[styles.text, { color: isDark ? '#ccc' : '#666' }]}>
        • The drawer contains additional screens like About and Help
      </Text>
      <Text style={[styles.text, { color: isDark ? '#ccc' : '#666' }]}>
        • You can access the main app features through the tab navigation
      </Text>
      
      <Text style={[styles.sectionTitle, { color: isDark ? '#fff' : '#000' }]}>
        Support
      </Text>
      <Text style={[styles.text, { color: isDark ? '#ccc' : '#666' }]}>
        If you need further assistance, please contact our support team.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 25,
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 8,
  },
});