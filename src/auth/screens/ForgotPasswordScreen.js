import React, {useState} from 'react';
import {View, TextInput, StyleSheet} from 'react-native';
import AppText from '../../common/components/AppText';
import {useForm, Controller} from 'react-hook-form';
import Screen from '../../common/components/Screen';
import GlassCard from '../../common/components/GlassCard';
import PrimaryButton from '../../common/components/PrimaryButton';
import AppHeader, {HeaderIconButton, HeaderBackButton} from '../../common/components/AppHeader';
import {colors, radius, spacing, typography, fonts} from '../../common/theme';

// Forgot password — DummyJSON has no password-reset endpoint, so this is a
// decorative (no-op) flow: it just shows a confirmation message.
export default function ForgotPasswordScreen({navigation}) {
  const [sent, setSent] = useState(false);
  const {control, handleSubmit, getValues, formState} = useForm({
    defaultValues: {email: ''},
    mode: 'onTouched',
  });

  return (
    <Screen padded={false}>
      <AppHeader
        title=""
        left={<HeaderBackButton onPress={() => navigation.goBack()} />}
      />
      <View style={styles.body}>
        <AppText style={styles.title}>Forgot password?</AppText>
        <AppText style={styles.subtitle}>
          No worries! Enter your email address below and we’ll send you a link to
          reset your password.
        </AppText>

        <GlassCard style={styles.card}>
          {sent ? (
            <View style={styles.sentBox}>
              <AppText style={styles.sentGlyph}>✉️</AppText>
              <AppText style={styles.sentTitle}>Check your inbox</AppText>
              <AppText style={styles.sentBody}>
                If {getValues('email') || 'that address'} is registered, a reset
                link is on its way. (Demo — no email is actually sent.)
              </AppText>
            </View>
          ) : (
            <>
              <AppText style={styles.label}>Email Address</AppText>
              <Controller
                control={control}
                name="email"
                rules={{required: 'Email is required'}}
                render={({field: {onChange, onBlur, value}}) => (
                  <View style={[styles.inputWrap, formState.errors.email && styles.inputWrapError]}>
                    <AppText style={styles.inputIcon}>✉️</AppText>
                    <TextInput
                      style={styles.input}
                      value={value}
                      onChangeText={onChange}
                      onBlur={onBlur}
                      placeholder="name@example.com"
                      placeholderTextColor={colors.outline}
                      keyboardType="email-address"
                      autoCapitalize="none"
                    />
                  </View>
                )}
              />
              {formState.errors.email ? (
                <AppText style={styles.fieldError}>{formState.errors.email.message}</AppText>
              ) : null}
              <PrimaryButton
                title="Send Reset Link  ➤"
                onPress={handleSubmit(() => setSent(true))}
                style={styles.submit}
              />
            </>
          )}
        </GlassCard>

        <AppText style={styles.footer}>
          Remember your password?{' '}
          <AppText style={styles.link} onPress={() => navigation.navigate('Login')}>
            Sign In
          </AppText>
        </AppText>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: {paddingHorizontal: spacing.marginMobile, paddingTop: spacing.xl},
  title: {...typography.displayLgMobile, color: colors.onSurface},
  subtitle: {...typography.bodyLg, color: colors.onSurfaceVariant, marginTop: spacing.sm, marginBottom: spacing.lg},
  card: {padding: spacing.lg},
  label: {...typography.labelSm, color: colors.onSurfaceVariant, marginBottom: spacing.xs},
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md - 4,
  },
  inputWrapError: {borderColor: colors.error},
  inputIcon: {fontSize: 15, marginRight: spacing.sm},
  input: {flex: 1, paddingVertical: 14, ...typography.bodyLg, color: colors.onSurface},
  fieldError: {...typography.caption, color: colors.error, marginTop: spacing.xs},
  submit: {marginTop: spacing.md},
  sentBox: {alignItems: 'center', paddingVertical: spacing.md},
  sentGlyph: {fontSize: 40},
  sentTitle: {...typography.headlineMd, color: colors.onSurface, marginTop: spacing.sm},
  sentBody: {...typography.bodyMd, color: colors.onSurfaceVariant, textAlign: 'center', marginTop: spacing.xs},
  footer: {...typography.bodyMd, color: colors.onSurfaceVariant, textAlign: 'center', marginTop: spacing.lg},
  link: {color: colors.primaryContainer, fontFamily: fonts.bold},
});
