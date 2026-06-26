import {
  Platform,
  UIManager,
  LayoutAnimation,
} from 'react-native';

// Enable LayoutAnimation on Android (no-op on iOS where it's always on). Call
// once at startup.
export function enableLayoutAnimations() {
  if (
    Platform.OS === 'android' &&
    UIManager.setLayoutAnimationEnabledExperimental
  ) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

// Smooth, consistent layout transition — call right before a state change that
// alters layout (expand/collapse, list add/remove, tab swap).
export function animateLayout() {
  LayoutAnimation.configureNext(
    LayoutAnimation.create(
      220,
      LayoutAnimation.Types.easeInEaseOut,
      LayoutAnimation.Properties.opacity,
    ),
  );
}
