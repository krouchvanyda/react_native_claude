import React, {useRef} from 'react';
import {Pressable, Animated} from 'react-native';

// Tap feedback: springs the content down to `scaleTo` on press-in and back on
// release. Reusable wrapper around Pressable (built-in Animated, native driver).
export default function PressableScale({
  children,
  onPress,
  style,
  scaleTo = 0.97,
  disabled = false,
  ...rest
}) {
  const scale = useRef(new Animated.Value(1)).current;

  const animateTo = toValue =>
    Animated.spring(scale, {
      toValue,
      useNativeDriver: true,
      speed: 40,
      bounciness: 8,
    }).start();

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => !disabled && animateTo(scaleTo)}
      onPressOut={() => animateTo(1)}
      disabled={disabled}
      {...rest}>
      <Animated.View style={[style, {transform: [{scale}]}]}>
        {children}
      </Animated.View>
    </Pressable>
  );
}
