import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import MainStack from './src/navigation/MainStack';
import { ToastProvider, ModalProvider } from './components/Alerts';

export default function App() {
  return (
    <ToastProvider>
      <ModalProvider>
        <NavigationContainer>
          <MainStack />
        </NavigationContainer>
      </ModalProvider>
    </ToastProvider>
  );
}
