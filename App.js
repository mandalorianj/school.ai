import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { Platform, View, Text, StyleSheet } from 'react-native';
import ChatScreen from './src/screens/ChatScreen';

// Wyłącz react-native-screens dla web, jeśli powoduje problemy
if (Platform.OS === 'web') {
  try {
    require('react-native-screens').enableScreens(false);
  } catch (e) {
    // Ignoruj błędy
  }
}

const Stack = createNativeStackNavigator();

export default function App() {
  // Dla web, renderuj bezpośrednio ChatScreen z prostym headerem
  if (Platform.OS === 'web') {
    return (
      <>
        <StatusBar style="dark" />
        <View style={styles.webContainer}>
          <View style={styles.webHeader}>
            <Text style={styles.webHeaderText}>School AI Chat</Text>
          </View>
          <ChatScreen />
        </View>
      </>
    );
  }

  // Dla iOS i Android, użyj pełnej nawigacji
  return (
    <>
      <StatusBar style="dark" />
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: {
              backgroundColor: '#6366f1',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        >
          <Stack.Screen 
            name="Chat" 
            component={ChatScreen}
            options={{
              title: 'School AI Chat',
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

const styles = StyleSheet.create({
  webContainer: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  webHeader: {
    backgroundColor: '#6366f1',
    padding: 16,
    paddingTop: Platform.OS === 'web' ? 20 : 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  webHeaderText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

