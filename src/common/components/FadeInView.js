import React, {useRef, useEffect} from 'react';
import {Animated} from 'react-native';

// Subtle entrance animation: fades in while sliding up a few px. Used to stagger
// list/cards into view. `delay` (ms) staggers items; `offset` sets slide distance.
export default function FadeInView({
  children,
  delay = 0,
  offset = 14,
  duration = 320,
  style,
}) {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration,
      delay,
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [progress, delay, duration]);

  const translateY = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [offset, 0],
  });

  return (
    <Animated.View style={[style, {opacity: progress, transform: [{translateY}]}]}>
      {children}
    </Animated.View>
  );
}
