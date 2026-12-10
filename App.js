import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import AppProvider from './src/context/AppProvider';
import AppNavigator from './src/navigation/AppNavigator';
import { navigationTheme } from './src/config/theme';

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer theme={navigationTheme}>
        <StatusBar style="light" />
        <AppNavigator />
      </NavigationContainer>
    </AppProvider>
  );
}
