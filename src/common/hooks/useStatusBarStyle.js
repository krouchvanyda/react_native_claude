import {useCallback} from 'react';
import {Platform, StatusBar} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';

// Per-screen status-bar control. While the screen is focused it sets the icon
// style (and, on Android only, the bar background color); on blur it reverts to
// the app defaults. iOS has no status-bar background color — only the icon
// style applies there.
//
//   useStatusBarStyle('light-content');                 // light icons, transparent bar
//   useStatusBarStyle('dark-content', colors.surface);  // dark icons, tinted bar (Android)
//   useStatusBarStyle();                                // defaults (dark icons, transparent)
export default function useStatusBarStyle(
  barStyle = 'dark-content',
  backgroundColor = 'transparent',
) {
  useFocusEffect(
    useCallback(() => {
      StatusBar.setBarStyle(barStyle, true);
      if (Platform.OS === 'android') {
        StatusBar.setBackgroundColor(backgroundColor, true);
      }
      return () => {
        StatusBar.setBarStyle('dark-content', true);
        if (Platform.OS === 'android') {
          StatusBar.setBackgroundColor('transparent', true);
        }
      };
    }, [barStyle, backgroundColor]),
  );
}
