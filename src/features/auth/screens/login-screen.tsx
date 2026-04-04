import React, { useCallback, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CommonActions } from '@react-navigation/native';
import { ReadyLogo }     from '@/components/ui/ready-logo';
import { colors }        from '@/theme/colors';
import { spacing }       from '@/theme/spacing';
import { typography }    from '@/theme/typography';
import type { LoginScreenProps } from '@/navigation/types';

const OTP_LENGTH   = 6;
const PHONE_LENGTH = 10;
const MOCK_DELAY   = 1500;

// ---------------------------------------------------------------------------
// Country code pill
// ---------------------------------------------------------------------------

const CountryPill: React.FC = () => (
  <View style={styles.countryPill}>
    <Text style={styles.flag}>🇮🇳</Text>
    <Text style={styles.dialCode}>+91</Text>
    <Text style={styles.pillChevron}> ›</Text>
  </View>
);

// ---------------------------------------------------------------------------
// Single OTP box
// ---------------------------------------------------------------------------

interface OtpBoxProps {
  value:     string;
  index:     number;
  isFocused: boolean;
  setRef:    (el: TextInput | null) => void;
  onChange:  (text: string, index: number) => void;
  onBackspace:(index: number) => void;
  onFocus:   (index: number) => void;
}

const OtpBox: React.FC<OtpBoxProps> = React.memo(
  ({ value, index, isFocused, setRef, onChange, onBackspace, onFocus }) => (
    <TextInput
      ref={setRef}
      style={[
        styles.otpBox,
        isFocused && styles.otpBoxFocus,
        value !== '' && styles.otpBoxFilled,
      ]}
      value={value}
      keyboardType="number-pad"
      maxLength={1}
      caretHidden
      selectTextOnFocus
      textAlign="center"
      onChangeText={(t) => onChange(t.replace(/\D/g, ''), index)}
      onKeyPress={({ nativeEvent }) => {
        if (nativeEvent.key === 'Backspace') onBackspace(index);
      }}
      onFocus={() => onFocus(index)}
      accessibilityLabel={`OTP digit ${index + 1}`}
    />
  ),
);

// ---------------------------------------------------------------------------
// Screen
// ---------------------------------------------------------------------------

export const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
  const [phone,         setPhone]         = useState('');
  const [otp,           setOtp]           = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [loading,       setLoading]       = useState(false);
  const [phoneError,    setPhoneError]    = useState(false);
  const [focusedOtp,    setFocusedOtp]    = useState(-1);

  const otpRefs = useRef<Array<TextInput | null>>(Array(OTP_LENGTH).fill(null));

  const isPhoneValid = phone.length === PHONE_LENGTH;
  const isOtpFull    = otp.every((d) => d !== '');
  const canSubmit    = isPhoneValid && isOtpFull && !loading;

  // ── Phone handlers ──

  const onPhoneChange = useCallback((text: string) => {
    const n = text.replace(/\D/g, '').slice(0, PHONE_LENGTH);
    setPhone(n);
    if (phoneError && n.length === PHONE_LENGTH) setPhoneError(false);
  }, [phoneError]);

  const onPhoneBlur = useCallback(() => {
    if (phone.length > 0 && phone.length < PHONE_LENGTH) setPhoneError(true);
  }, [phone]);

  // ── OTP handlers ──

  const setOtpRef = useCallback(
    (index: number) => (el: TextInput | null) => { otpRefs.current[index] = el; },
    [],
  );

  const onOtpChange = useCallback((text: string, index: number) => {
    const digit = text.slice(-1);
    setOtp((prev) => {
      const next = [...prev];
      next[index] = digit;
      return next;
    });
    if (digit && index < OTP_LENGTH - 1) {
      otpRefs.current[index + 1]?.focus();
    }
  }, []);

  const onOtpBackspace = useCallback((index: number) => {
    setOtp((prev) => {
      const next = [...prev];
      if (next[index] !== '') {
        next[index] = '';
        return next;
      }
      if (index > 0) {
        next[index - 1] = '';
        otpRefs.current[index - 1]?.focus();
      }
      return next;
    });
  }, []);

  const onOtpFocus = useCallback((index: number) => setFocusedOtp(index), []);

  // ── Submit ──

  const handleSubmit = useCallback(() => {
    if (!canSubmit) return;
    Keyboard.dismiss();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.dispatch(
        CommonActions.reset({ index: 0, routes: [{ name: 'Main' }] }),
      );
    }, MOCK_DELAY);
  }, [canSubmit, navigation]);

  const handleBack = useCallback(() => navigation.goBack(), [navigation]);

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.kav}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Back arrow */}
          <Pressable
            style={styles.backBtn}
            onPress={handleBack}
            hitSlop={16}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Text style={styles.backArrow}>←</Text>
          </Pressable>

          {/* Logo */}
          <View style={styles.logoWrap}>
            <ReadyLogo size="md" />
          </View>

          {/* Heading */}
          <Text style={styles.heading}>
            <Text style={styles.headingOrange}>Kickstart</Text>
            <Text style={styles.headingBlack}>{' your journey'}</Text>
          </Text>

          {/* Subtitle */}
          <Text style={styles.subtitle}>
            We will send you an OTP to verify your number.
          </Text>

          {/* Phone section */}
          <View style={styles.section}>
            <Text style={styles.label}>Phone number</Text>
            <View style={styles.phoneRow}>
              <CountryPill />
              <TextInput
                style={styles.phoneInput}
                value={phone}
                onChangeText={onPhoneChange}
                onBlur={onPhoneBlur}
                keyboardType="phone-pad"
                placeholder="Enter 10-digit number"
                placeholderTextColor={colors.textSecondary}
                maxLength={PHONE_LENGTH}
                returnKeyType="done"
                accessibilityLabel="Phone number input"
              />
            </View>
            {phoneError && (
              <Text style={styles.errorTxt}>
                Please enter a valid 10-digit mobile number.
              </Text>
            )}
          </View>

          {/* OTP section — shown only once phone is valid */}
          {isPhoneValid && (
            <View style={styles.section}>
              <Text style={styles.label}>Enter the OTP</Text>
              <View style={styles.otpRow}>
                {otp.map((digit, i) => (
                  <OtpBox
                    key={i}
                    index={i}
                    value={digit}
                    isFocused={focusedOtp === i}
                    setRef={setOtpRef(i)}
                    onChange={onOtpChange}
                    onBackspace={onOtpBackspace}
                    onFocus={onOtpFocus}
                  />
                ))}
              </View>
            </View>
          )}

          {/* Spacer so button sits below content, not floating */}
          <View style={styles.spacer} />

          {/* Continue button — fixed at scroll bottom via minHeight on container */}
          <Pressable
            style={[styles.submitBtn, !canSubmit && styles.submitBtnDisabled]}
            onPress={handleSubmit}
            disabled={!canSubmit}
            accessibilityRole="button"
            accessibilityLabel="Continue"
            accessibilityState={{ disabled: !canSubmit, busy: loading }}
          >
            {loading
              ? <ActivityIndicator color="#FFFFFF" size="small" />
              : <Text style={styles.submitTxt}>Continue</Text>
            }
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  kav: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: spacing.screenPadding,
    paddingBottom: 24,
    minHeight: '100%',
  },

  backBtn: {
    marginTop: 12,
    alignSelf: 'flex-start',
  },
  backArrow: {
    fontSize: 22,
    color: colors.text,
    fontFamily: typography.fonts.inter.regular,
  },

  logoWrap: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 28,
  },

  heading: {
    marginBottom: 8,
  },
  headingOrange: {
    fontFamily: typography.fonts.inter.bold,
    fontSize: 28,
    color: colors.primary,
  },
  headingBlack: {
    fontFamily: typography.fonts.inter.bold,
    fontSize: 28,
    color: colors.text,
  },
  subtitle: {
    fontFamily: typography.fonts.inter.regular,
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: 28,
  },

  section: {
    marginBottom: 24,
  },
  label: {
    fontFamily: typography.fonts.inter.regular,
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 8,
  },

  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: 4,
  },
  countryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 10,
    marginRight: 10,
  },
  flag: { fontSize: 18 },
  dialCode: {
    fontFamily: typography.fonts.inter.semiBold,
    fontSize: 14,
    color: colors.text,
    marginLeft: 4,
  },
  pillChevron: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  phoneInput: {
    flex: 1,
    height: 44,
    fontFamily: typography.fonts.inter.regular,
    fontSize: 15,
    color: colors.text,
  },

  errorTxt: {
    fontFamily: typography.fonts.inter.regular,
    fontSize: 12,
    color: colors.error,
    marginTop: 4,
  },

  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  otpBox: {
    width: 46,
    height: 52,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.background,
    fontFamily: typography.fonts.inter.semiBold,
    fontSize: 20,
    color: colors.text,
    textAlign: 'center',
  },
  otpBoxFocus: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  otpBoxFilled: {
    borderColor: colors.text,
  },

  // Pushes submit to the bottom of the scroll
  spacer: {
    flex: 1,
    minHeight: 32,
  },

  submitBtn: {
    width: '100%',
    height: 54,
    borderRadius: 999,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitBtnDisabled: {
    opacity: 0.45,
  },
  submitTxt: {
    fontFamily: typography.fonts.inter.semiBold,
    fontSize: 16,
    color: '#FFFFFF',
  },
});
