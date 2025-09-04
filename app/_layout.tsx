import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Drawer } from 'expo-router/drawer';
import { useColorScheme } from 'react-native';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        screenOptions={{
          headerShown: true,
          drawerStyle: {
            backgroundColor: colorScheme === 'dark' ? '#1f1f1f' : '#fff',
            width: 280,
          },
          headerStyle: {
            backgroundColor: colorScheme === 'dark' ? '#1f1f1f' : '#fff',
          },
          headerTintColor: colorScheme === 'dark' ? '#fff' : '#000',
          drawerActiveTintColor: '#007AFF',
          drawerInactiveTintColor: colorScheme === 'dark' ? '#ccc' : '#666',
        }}
      >
        <Drawer.Screen
          name="(tabs)"
          options={{
            drawerLabel: 'Main',
            title: 'Home',
          }}
        />
        <Drawer.Screen
          name="about"
          options={{
            drawerLabel: 'About',
            title: 'About',
          }}
        />
        <Drawer.Screen
          name="help"
          options={{
            drawerLabel: 'Help',
            title: 'Help',
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}