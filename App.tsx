import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import MainNavigation from './src/navigation/MainNavigation';
import { LogBox } from 'react-native';
import Toast from 'react-native-toast-message';
import { useNotificationSetup } from './utils/notificationService';
LogBox.ignoreAllLogs();

const App = () => {
      useNotificationSetup();
  return (
    <SafeAreaProvider>
      <MainNavigation />
        <Toast />

    </SafeAreaProvider>
  );
};

export default App;
