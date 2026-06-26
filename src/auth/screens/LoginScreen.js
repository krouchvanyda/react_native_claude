import React from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import AppText from '../../common/components/AppText';
import {useForm, Controller} from 'react-hook-form';
import {useDispatch, useSelector} from 'react-redux';

import Screen from '../../common/components/Screen';
import GlassCard from '../../common/components/GlassCard';
import PrimaryButton from '../../common/components/PrimaryButton';
import SocialLoginButtons from '../components/SocialLoginButtons';
import {colors, radius, spacing, typography, fonts} from '../../common/theme';
import {login, selectAuth} from '../authSlice';

// DummyJSON seeded demo credentials (prefilled for convenience).
const DEMO = {username: 'emilys', password: 'emilyspass'};

export default function LoginScreen({navigation}) {
  const dispatch = useDispatch();
  const {status, error} = useSelector(selectAuth);
  const loading = status === 'loading';

  const {control, handleSubmit, formState} = useForm({
    defaultValues: {username: DEMO.username, password: DEMO.password},
    mode: 'onTouched',
  });

  const onSubmit = values => {
    dispatch(login(values));
  };

  return (
    <Screen padded={false}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled">
          {/* Brand mark — 1rem radius + 3deg rotation (DESIGN.md "Shapes"). */}
          <View style={styles.brandWrap}>
            <View style={styles.brandIcon}>
              <AppText style={styles.brandGlyph}>◆</AppText>
            </View>
            <AppText style={styles.brandName}>ShopVibe</AppText>
            <AppText style={styles.brandTagline}>
              Curated style, effortlessly discovered.
            </AppText>
          </View>

          <GlassCard style={styles.card}>
            <AppText style={styles.cardTitle}>Welcome back</AppText>
            <AppText style={styles.cardSubtitle}>Sign in to continue</AppText>

            <Field
              control={control}
              name="username"
              label="Username"
              placeholder="emilys"
              icon="👤"
              autoCapitalize="none"
              rules={{required: 'Username is required'}}
              error={formState.errors.username?.message}
            />

            <Field
              control={control}
              name="password"
              label="Password"
              placeholder="••••••••"
              icon="🔒"
              secureTextEntry
              autoCapitalize="none"
              rules={{required: 'Password is required'}}
              error={formState.errors.password?.message}
            />

            <View style={styles.optionsRow}>
              <AppText style={styles.rememberText}>Remember me</AppText>
              <AppText
                style={styles.link}
                onPress={() => navigation.navigate('ForgotPassword')}>
                Forgot Password?
              </AppText>
            </View>

            {error ? <AppText style={styles.formError}>{error}</AppText> : null}

            <PrimaryButton
              title="Login  →"
              onPress={handleSubmit(onSubmit)}
              loading={loading}
              style={styles.submit}
            />

            <View style={styles.dividerRow}>
              <View style={styles.divider} />
              <AppText style={styles.dividerText}>or continue with</AppText>
              <View style={styles.divider} />
            </View>

            <SocialLoginButtons />
          </GlassCard>

          <AppText style={styles.footer}>
            Don’t have an account?{' '}
            <AppText style={styles.link} onPress={() => navigation.navigate('SignUp')}>
              Sign up for free
            </AppText>
          </AppText>

          <AppText style={styles.demoHint}>
            Demo: emilys / emilyspass (DummyJSON seeded account)
          </AppText>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

// Soft-inset input field with a left icon (DESIGN.md "Input Fields").
function Field({
  control,
  name,
  label,
  rules,
  error,
  icon,
  ...inputProps
}) {
  return (
    <View style={styles.field}>
      <AppText style={styles.label}>{label}</AppText>
      <Controller
        control={control}
        name={name}
        rules={rules}
        render={({field: {onChange, onBlur, value}}) => (
          <View style={[styles.inputWrap, error && styles.inputWrapError]}>
            {icon ? <AppText style={styles.inputIcon}>{icon}</AppText> : null}
            <TextInput
              style={styles.input}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholderTextColor={colors.outline}
              {...inputProps}
            />
          </View>
        )}
      />
      {error ? <AppText style={styles.fieldError}>{error}</AppText> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {flex: 1},
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.marginMobile,
    paddingVertical: spacing.xl,
  },
  brandWrap: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  brandIcon: {
    width: 64,
    height: 64,
    borderRadius: radius.lg,
    backgroundColor: colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{rotate: '3deg'}],
  },
  brandGlyph: {
    color: colors.onPrimary,
    fontSize: 30,
  },
  brandName: {
    ...typography.displayLgMobile,
    color: colors.onSurface,
    marginTop: spacing.md,
  },
  brandTagline: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    marginTop: spacing.xs,
  },
  card: {
    padding: spacing.lg,
  },
  cardTitle: {
    ...typography.headlineMd,
    color: colors.onSurface,
  },
  cardSubtitle: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    marginBottom: spacing.md,
  },
  field: {
    marginBottom: spacing.md,
  },
  label: {
    ...typography.labelSm,
    color: colors.onSurfaceVariant,
    marginBottom: spacing.xs,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerLowest,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md - 4,
  },
  inputWrapError: {
    borderColor: colors.error,
  },
  inputIcon: {
    fontSize: 16,
    marginRight: spacing.sm,
    color: colors.outline,
  },
  input: {
    flex: 1,
    paddingVertical: Platform.OS === 'ios' ? 14 : 10,
    ...typography.bodyLg,
    color: colors.onSurface,
  },
  fieldError: {
    ...typography.caption,
    color: colors.error,
    marginTop: spacing.xs,
  },
  formError: {
    ...typography.bodyMd,
    color: colors.error,
    marginBottom: spacing.sm,
  },
  optionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  rememberText: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
  },
  link: {
    ...typography.labelSm,
    color: colors.primaryContainer,
    fontFamily: fonts.bold,
  },
  footer: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
  submit: {
    marginTop: spacing.sm,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.md,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: colors.outlineVariant,
  },
  dividerText: {
    ...typography.caption,
    color: colors.onSurfaceVariant,
    marginHorizontal: spacing.sm,
  },
  demoHint: {
    ...typography.caption,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
});
