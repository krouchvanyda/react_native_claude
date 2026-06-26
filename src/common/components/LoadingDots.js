import React, {useEffect, useRef} from 'react';
import {View, Animated, Easing, StyleSheet} from 'react-native';
import {colors} from '../theme';

// Custom branded loader with three selectable styles (all pure Animated +
// useNativeDriver, no extra dependency). Pick via the `variant` prop:
//   • 'wave'        — staggeredDotsWave: a row of dots bobbing in a ripple
//   • 'progressive' — progressiveDots:   a highlight that grows across the row
//   • 'triangle'    — dotsTriangle:      three dots spinning in a triangle
// `size` is the dot diameter; the loader scales to it.
{/* <LoadingDots />                       // wave (default)
<LoadingDots variant="progressive" />
<LoadingDots variant="triangle" size={14} color={colors.secondary} /> */}
const STAGGER = 130; // ms offset between adjacent dots

// ─── staggeredDotsWave ──────────────────────────────────────────────────────
function WaveDots({size, color}) {
  const count = 4;
  const dots = useDotValues(count);

  useEffect(() => runStaggered(dots, count, STAGGER), [dots]);

  return (
    <View style={styles.row}>
      {dots.map((d, i) => (
        <Animated.View
          key={i}
          style={[
            dotStyle(size, color),
            {
              opacity: range(d, [0.4, 1]),
              transform: [{translateY: range(d, [0, -size])}],
            },
          ]}
        />
      ))}
    </View>
  );
}

// ─── progressiveDots ────────────────────────────────────────────────────────
function ProgressiveDots({size, color}) {
  const count = 4;
  const dots = useDotValues(count);

  useEffect(() => runStaggered(dots, count, STAGGER + 20), [dots]);

  return (
    <View style={styles.row}>
      {dots.map((d, i) => (
        <Animated.View
          key={i}
          style={[
            dotStyle(size, color),
            {
              opacity: range(d, [0.3, 1]),
              transform: [{scale: range(d, [0.6, 1.25])}],
            },
          ]}
        />
      ))}
    </View>
  );
}

// ─── dotsTriangle ───────────────────────────────────────────────────────────
const ANGLES = [-90, 30, 150]; // top, bottom-right, bottom-left
function TriangleDots({size, color}) {
  const spin = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const rotate = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 1100,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    const breathe = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 550,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 550,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    );
    rotate.start();
    breathe.start();
    return () => {
      rotate.stop();
      breathe.stop();
    };
  }, [spin, pulse]);

  const rotate = range(spin, ['0deg', '360deg']);
  const radius = size * 1.25;
  const box = radius * 2 + size;

  return (
    <Animated.View style={{width: box, height: box, transform: [{rotate}]}}>
      {ANGLES.map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const left = box / 2 + radius * Math.cos(rad) - size / 2;
        const top = box / 2 + radius * Math.sin(rad) - size / 2;
        const phase = i === 1 ? Animated.subtract(1, pulse) : pulse;
        return (
          <Animated.View
            key={i}
            style={[
              dotStyle(size, color),
              {
                position: 'absolute',
                left,
                top,
                marginHorizontal: 0,
                opacity: range(phase, [0.45, 1]),
                transform: [{scale: range(phase, [0.6, 1])}],
              },
            ]}
          />
        );
      })}
    </Animated.View>
  );
}

const VARIANTS = {
  wave: WaveDots,
  progressive: ProgressiveDots,
  triangle: TriangleDots,
};

export default function LoadingDots({
  size = 12,
  color = colors.primaryContainer,
  variant = 'wave',
  style,
}) {
  const Inner = VARIANTS[variant] || WaveDots;
  return (
    <View style={[styles.wrap, style]}>
      <Inner size={size} color={color} />
    </View>
  );
}

// ─── shared helpers ─────────────────────────────────────────────────────────
// Lazily create `count` Animated.Values once.
function useDotValues(count) {
  const ref = useRef(null);
  if (!ref.current) {
    ref.current = Array.from({length: count}, () => new Animated.Value(0));
  }
  return ref.current;
}

// Staggered up/down loop shared by the row-based variants. Returns a cleanup fn.
function runStaggered(dots, count, stagger) {
  const anims = dots.map((d, i) =>
    Animated.loop(
      Animated.sequence([
        Animated.delay(i * stagger),
        Animated.timing(d, {
          toValue: 1,
          duration: 300,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(d, {
          toValue: 0,
          duration: 300,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.delay((count - 1 - i) * stagger),
      ]),
    ),
  );
  anims.forEach(a => a.start());
  return () => anims.forEach(a => a.stop());
}

const range = (val, outputRange) =>
  val.interpolate({inputRange: [0, 1], outputRange});

const dotStyle = (size, color) => ({
  width: size,
  height: size,
  borderRadius: size / 2,
  marginHorizontal: size * 0.3,
  backgroundColor: color,
});

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
