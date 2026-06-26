import React, {useState} from 'react';
import {
  View,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import AppText from '../../common/components/AppText';
import {useForm, Controller} from 'react-hook-form';
import Screen from '../../common/components/Screen';
import GlassCard from '../../common/components/GlassCard';
import PrimaryButton from '../../common/components/PrimaryButton';
import SocialLoginButtons from '../components/SocialLoginButtons';
import apiClient, {toErrorMessage} from '../../common/api/apiClient';
import {colors, radius, spacing, typography, fonts} from '../../common/theme';

// Sign up — POST /users/add. NOTE: DummyJSON does not persist new users, so the
// created account can't actually log in afterwards; this is a realistic-looking
// flow over a fake endpoint. On success we route back to Login.
export default function SignUpScreen({navigation}) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [agreed, setAgreed] = useState(false);

  const {control, handleSubmit, formState} = useForm({
    defaultValues: {firstName: '', username: '', email: '', password: ''},
    mode: 'onTouched',
  });

  const onSubmit = async values => {
    if (!agreed) {
      setError('Please agree to the Terms & Conditions to continue.');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const [firstName, ...rest] = values.firstName.trim().split(' ');
      await apiClient.post('/users/add', {
        firstName,
        lastName: rest.join(' '),
        username: values.username,
        email: values.email,
        password: values.password,
      });
      navigation.navigate('Login', {justSignedUp: true});
    } catch (e) {
      setError(toErrorMessage(e));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Screen padded={false}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled">
          <AppText style={styles.brand}>ShopVibe</AppText>
          <AppText style={styles.tagline}>
            Join the premium community of curated retail enthusiasts.
          </AppText>

          <GlassCard style={styles.card}>
            <Field control={control} name="firstName" label="Full Name" icon="👤" placeholder="Emily Johnson" rules={{required: 'Required'}} error={formState.errors.firstName?.message} />
            <Field control={control} name="username" label="Username" icon="@" placeholder="emilys" autoCapitalize="none" rules={{required: 'Required'}} error={formState.errors.username?.message} />
            <Field control={control} name="email" label="Email Address" icon="✉️" placeholder="emily@example.com" keyboardType="email-address" autoCapitalize="none" rules={{required: 'Required'}} error={formState.errors.email?.message} />
            <Field control={control} name="password" label="Password" icon="🔒" placeholder="••••••••" secureTextEntry autoCapitalize="none" rules={{required: 'Required', minLength: {value: 4, message: 'Min 4 characters'}}} error={formState.errors.password?.message} />

            <Pressable style={styles.agreeRow} onPress={() => setAgreed(a => !a)}>
              <View style={[styles.checkbox, agreed && styles.checkboxOn]}>
                {agreed ? <AppText style={styles.checkmark}>✓</AppText> : null}
              </View>
              <AppText style={styles.agreeText}>
                I agree to the <AppText style={styles.link}>Terms & Conditions</AppText> and{' '}
                <AppText style={styles.link}>Privacy Policy</AppText>.
              </AppText>
            </Pressable>

            {error ? <AppText style={styles.formError}>{error}</AppText> : null}

            <PrimaryButton title="Create Account" onPress={handleSubmit(onSubmit)} loading={submitting} style={styles.submit} />

            <View style={styles.dividerRow}>
              <View style={styles.divider} />
              <AppText style={styles.dividerText}>or continue with</AppText>
              <View style={styles.divider} />
            </View>
            <SocialLoginButtons />
          </GlassCard>

          <AppText style={styles.footer}>
            Already have an account?{' '}
            <AppText style={styles.link} onPress={() => navigation.navigate('Login')}>
              Login
            </AppText>
          </AppText>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

function Field({control, name, label, rules, error, icon, ...inputProps}) {
  return (
    <View style={styles.field}>
      <AppText style={styles.label}>{label}</AppText>
      <Controller
        control={control}
        name={name}
        rules={rules}
        render={({field: {onChange, onBlur, value}}) => (
          <View style={[styles.inputWrap, error && styles.inputWrapError]}>
            <AppText style={styles.inputIcon}>{icon}</AppText>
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
  brand: {
    ...typography.displayLgMobile,
    color: colors.primaryContainer,
    textAlign: 'center',
    fontFamily: fonts.bold,
  },
  tagline: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    marginTop: spacing.xs,
    marginBottom: spacing.xl,
  },
  card: {padding: spacing.lg},
  field: {marginBottom: spacing.md},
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
  inputIcon: {fontSize: 15, marginRight: spacing.sm, color: colors.outline},
  input: {flex: 1, paddingVertical: Platform.OS === 'ios' ? 14 : 10, ...typography.bodyLg, color: colors.onSurface},
  fieldError: {...typography.caption, color: colors.error, marginTop: spacing.xs},
  agreeRow: {flexDirection: 'row', alignItems: 'center', marginVertical: spacing.sm},
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    marginRight: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxOn: {backgroundColor: colors.primaryContainer, borderColor: colors.primaryContainer},
  checkmark: {color: colors.onPrimary, fontSize: 13, fontFamily: fonts.bold},
  agreeText: {...typography.caption, color: colors.onSurfaceVariant, flex: 1},
  link: {color: colors.primaryContainer, fontFamily: fonts.bold},
  formError: {...typography.bodyMd, color: colors.error, marginBottom: spacing.sm},
  submit: {marginTop: spacing.sm},
  dividerRow: {flexDirection: 'row', alignItems: 'center', marginVertical: spacing.md},
  divider: {flex: 1, height: 1, backgroundColor: colors.outlineVariant},
  dividerText: {...typography.caption, color: colors.onSurfaceVariant, marginHorizontal: spacing.sm},
  footer: {...typography.bodyMd, color: colors.onSurfaceVariant, textAlign: 'center', marginTop: spacing.lg},
});
