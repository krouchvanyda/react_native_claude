import React from 'react';
import {View, Image, Pressable, StyleSheet} from 'react-native';
import AppText from '../../common/components/AppText';
import {useDispatch} from 'react-redux';
import {incrementQty, decrementQty, removeFromCart} from '../cartSlice';
import {animateLayout} from '../../common/utils/animations';
import {colors, radius, spacing, typography, softShadow, fonts} from '../../common/theme';

// One cart line in a glass card: thumbnail, title + subtitle, indigo price,
// qty stepper (− n +), and a trash button — matching the Stitch cart design.
export default function CartItemRow({item}) {
  const dispatch = useDispatch();

  return (
    <View style={styles.card}>
      <Image source={{uri: item.thumbnail}} style={styles.image} />
      <View style={styles.info}>
        <View style={styles.topRow}>
          <AppText style={styles.title} numberOfLines={2}>
            {item.title}
          </AppText>
          <Pressable
            onPress={() => {
              animateLayout();
              dispatch(removeFromCart(item.id));
            }}
            hitSlop={8}>
            <AppText style={styles.trash}>🗑️</AppText>
          </Pressable>
        </View>

        <View style={styles.bottomRow}>
          <AppText style={styles.price}>
            ${(item.price * item.quantity).toFixed(2)}
          </AppText>
          <View style={styles.stepper}>
            <Pressable
              onPress={() => dispatch(decrementQty(item.id))}
              style={styles.stepBtn}>
              <AppText style={styles.stepText}>−</AppText>
            </Pressable>
            <AppText style={styles.qty}>{item.quantity}</AppText>
            <Pressable
              onPress={() => dispatch(incrementQty(item.id))}
              style={styles.stepBtn}>
              <AppText style={styles.stepText}>+</AppText>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: colors.surfaceContainerHighest,
    borderRadius: radius.lg,
    padding: spacing.sm,
    marginBottom: spacing.md,
    ...softShadow,
  },
  image: {
    width: 76,
    height: 76,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceContainer,
  },
  info: {
    flex: 1,
    marginLeft: spacing.md,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  title: {
    ...typography.labelSm,
    fontSize: 14,
    color: colors.onSurface,
    flex: 1,
    marginRight: spacing.sm,
  },
  trash: {
    fontSize: 15,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  price: {
    ...typography.bodyLg,
    fontFamily: fonts.bold,
    color: colors.primaryContainer,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: radius.md,
  },
  stepBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: {
    fontSize: 18,
    color: colors.primaryContainer,
    fontFamily: fonts.bold,
  },
  qty: {
    ...typography.labelSm,
    color: colors.onSurface,
    minWidth: 20,
    textAlign: 'center',
  },
});
