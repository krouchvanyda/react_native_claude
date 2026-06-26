/**
 * ShopVibe — DummyJSON-backed e-commerce + recipe discovery app.
 * @format
 */
import React from 'react';
import {StatusBar} from 'react-native';
import {Provider} from 'react-redux';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {store} from './src/common/store/store';
import AppNavigator from './src/common/navigation/AppNavigator';
import {enableLayoutAnimations} from './src/common/utils/animations';

// Enable Android LayoutAnimation once at module load.
enableLayoutAnimations();

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <StatusBar
          barStyle="dark-content"
          backgroundColor="transparent"
          translucent
        />
        <AppNavigator />
      </SafeAreaProvider>
    </Provider>
  );
}
