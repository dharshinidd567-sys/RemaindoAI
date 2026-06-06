/**
 * RemindAI — LoginScreen.jsx
 * Full Login + Register tab switcher with biometric UI.
 *
 * Dependencies:
 *   npx expo install expo-linear-gradient
 *   npx expo install @expo/vector-icons   (optional, for icons)
 */

import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Animated,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  StatusBar,
  Alert,
  type KeyboardTypeOptions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import styles from './loginscreen.styles';
import type { LoginScreenProps } from './loginscreen.types';

const { width } = Dimensions.get('window');

// ── Design Tokens ─────────────────────────────────────────────
const C = {
  bg:           '#0A0B1E',
  bgCard:       '#0D0E24',
  primary:      '#7C6FFF',
  primaryLight: '#A89EFF',
  primaryDark:  '#5048E5',
  accent:       '#FF6B9D',
  text:         '#FFFFFF',
  textSec:      'rgba(255,255,255,0.65)',
  textMuted:    'rgba(255,255,255,0.35)',
  border:       'rgba(255,255,255,0.1)',
  inputBg:      'rgba(255,255,255,0.06)',
  inputBorder:  'rgba(255,255,255,0.12)',
  inputFocus:   'rgba(108,99,255,0.5)',
  success:      '#4ECDC4',
  error:        '#FF6B6B',
};

type InputFieldProps = {
  icon: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
};

type SocialBtnProps = {
  icon: string;
  label: string;
  onPress: () => void;
};

type DividerProps = {
  label: string;
};

type PasswordStrengthProps = {
  password: string;
};

// ── Reusable Input Field ───────────────────────────────────────
function InputField({
  icon,
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  keyboardType,
  autoCapitalize,
}: InputFieldProps) {
  const [focused, setFocused] = useState(false);
  return (
    <View
      style={[
        styles.inputWrap,
        { borderColor: focused ? C.inputFocus : C.inputBorder },
      ]}
    >
      <Text style={styles.inputIcon}>{icon}</Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={C.textMuted}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType || 'default'}
        autoCapitalize={autoCapitalize || 'none'}
        autoCorrect={false}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        selectionColor={C.primary}
      />
    </View>
  );
}

// ── Social Button ──────────────────────────────────────────────
function SocialBtn({ icon, label, onPress }: SocialBtnProps) {
  return (
    <TouchableOpacity style={styles.socialBtn} onPress={onPress} activeOpacity={0.75}>
      <Text style={styles.socialIcon}>{icon}</Text>
      <Text style={styles.socialLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

// ── Divider ────────────────────────────────────────────────────
function Divider({ label }: DividerProps) {
  return (
    <View style={styles.dividerRow}>
      <View style={styles.dividerLine} />
      <Text style={styles.dividerText}>{label}</Text>
      <View style={styles.dividerLine} />
    </View>
  );
}

// ── Main Component ─────────────────────────────────────────────
export default function LoginScreen({ navigation }: LoginScreenProps) {
  const [tab, setTab]           = useState('login');   // 'login' | 'register'
  const tabAnim                 = useRef(new Animated.Value(0)).current;

  // Login form state
  const [loginEmail,    setLoginEmail]    = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register form state
  const [regName,     setRegName]     = useState('');
  const [regEmail,    setRegEmail]    = useState('');
  const [regPhone,    setRegPhone]    = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirm,  setRegConfirm]  = useState('');

  // ── Tab switch animation ─────────────────────────────────
  const switchTab = useCallback((t: 'login' | 'register') => {
    setTab(t);
    Animated.spring(tabAnim, {
      toValue: t === 'login' ? 0 : 1,
      tension: 80,
      friction: 9,
      useNativeDriver: false,
    }).start();
  }, [tabAnim]);

  const indicatorLeft = tabAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '50%'],
  });

  // ── Handlers ────────────────────────────────────────────
  const handleLogin = useCallback(() => {
    if (!loginEmail || !loginPassword) {
      Alert.alert('RemindAI', 'Please enter email and password.');
      return;
    }
    // TODO: call your auth API
    navigation?.navigate?.('Dashboard');
  }, [loginEmail, loginPassword, navigation]);

  const handleRegister = useCallback(() => {
    if (!regName || !regEmail || !regPassword) {
      Alert.alert('RemindAI', 'Please fill in all required fields.');
      return;
    }
    if (regPassword !== regConfirm) {
      Alert.alert('RemindAI', 'Passwords do not match.');
      return;
    }
    // TODO: call your register API
    navigation?.navigate?.('Onboarding1');
  }, [regName, regEmail, regPassword, regConfirm, navigation]);

  const handleBiometric = useCallback(() => {
    // TODO: integrate expo-local-authentication
    Alert.alert('RemindAI', 'Biometric authentication triggered.');
  }, []);

  // ── Render ──────────────────────────────────────────────
  return (
    <LinearGradient
      colors={[C.bg, '#130D2E']}
      start={{ x: 0, y: 0 }}
      end={{ x: 0.8, y: 1 }}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* ── Logo ── */}
          <View style={styles.logoWrap}>
            <LinearGradient
              colors={['#B8B0FF', C.primary, '#4A3FBF']}
              start={{ x: 0.3, y: 0.2 }}
              end={{ x: 0.8, y: 0.9 }}
              style={styles.logoOrb}
            >
              <Text style={styles.logoEmoji}>🔔</Text>
            </LinearGradient>
            <Text style={styles.logoName}>
              Remind<Text style={{ color: C.primaryLight }}>AI</Text>
            </Text>
          </View>

          {/* ── Heading ── */}
          <View style={styles.headingWrap}>
            <Text style={styles.heading}>
              {tab === 'login' ? 'Welcome back 👋' : 'Create account ✨'}
            </Text>
            <Text style={styles.subHeading}>
              {tab === 'login'
                ? 'Sign in to continue your journey'
                : 'Join thousands of organised people'}
            </Text>
          </View>

          {/* ── Tab Switcher ── */}
          <View style={styles.tabBar}>
            <Animated.View style={[styles.tabIndicator, { left: indicatorLeft }]} />
            <TouchableOpacity
              style={styles.tabBtn}
              onPress={() => switchTab('login')}
              activeOpacity={0.8}
            >
              <Text style={[styles.tabText, tab === 'login' && styles.tabTextActive]}>
                Sign In
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.tabBtn}
              onPress={() => switchTab('register')}
              activeOpacity={0.8}
            >
              <Text style={[styles.tabText, tab === 'register' && styles.tabTextActive]}>
                Register
              </Text>
            </TouchableOpacity>
          </View>

          {/* ── Form ── */}
          <View style={styles.form}>
            {tab === 'login' ? (
              <>
                <InputField
                  icon="📧"
                  placeholder="Email or phone number"
                  value={loginEmail}
                  onChangeText={setLoginEmail}
                  keyboardType="email-address"
                />
                <InputField
                  icon="🔒"
                  placeholder="Password"
                  value={loginPassword}
                  onChangeText={setLoginPassword}
                  secureTextEntry
                />
                <TouchableOpacity style={styles.forgotWrap}>
                  <Text style={styles.forgotText}>Forgot Password?</Text>
                </TouchableOpacity>

                {/* Primary CTA */}
                <TouchableOpacity onPress={handleLogin} activeOpacity={0.85}>
                  <LinearGradient
                    colors={[C.primary, C.primaryDark]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.btnPrimary}
                  >
                    <Text style={styles.btnPrimaryText}>Sign In</Text>
                  </LinearGradient>
                </TouchableOpacity>

                <Divider label="or continue with" />

                <SocialBtn icon="🍎" label="Continue with Apple"  onPress={() => {}} />
                <SocialBtn icon="🟦" label="Continue with Google" onPress={() => {}} />

                {/* Biometric */}
                <View style={styles.bioRow}>
                  <Text style={styles.bioLabel}>Or use biometric login</Text>
                  <TouchableOpacity style={styles.bioBtn} onPress={handleBiometric} activeOpacity={0.8}>
                    <LinearGradient
                      colors={[C.primary, C.accent]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.bioBtnGrad}
                    >
                      <Text style={styles.bioEmoji}>👆</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </>
            ) : (
              <>
                <InputField
                  icon="👤"
                  placeholder="Full name"
                  value={regName}
                  onChangeText={setRegName}
                  autoCapitalize="words"
                />
                <InputField
                  icon="📧"
                  placeholder="Email address"
                  value={regEmail}
                  onChangeText={setRegEmail}
                  keyboardType="email-address"
                />
                <InputField
                  icon="📱"
                  placeholder="Phone number (optional)"
                  value={regPhone}
                  onChangeText={setRegPhone}
                  keyboardType="phone-pad"
                />
                <InputField
                  icon="🔒"
                  placeholder="Create password"
                  value={regPassword}
                  onChangeText={setRegPassword}
                  secureTextEntry
                />
                <InputField
                  icon="🔐"
                  placeholder="Confirm password"
                  value={regConfirm}
                  onChangeText={setRegConfirm}
                  secureTextEntry
                />

                {/* Password strength bar */}
                <PasswordStrength password={regPassword} />

                <TouchableOpacity onPress={handleRegister} activeOpacity={0.85}>
                  <LinearGradient
                    colors={[C.primary, C.primaryDark]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.btnPrimary}
                  >
                    <Text style={styles.btnPrimaryText}>Create Account →</Text>
                  </LinearGradient>
                </TouchableOpacity>

                <Text style={styles.termsText}>
                  By registering you agree to our{' '}
                  <Text style={{ color: C.primaryLight }}>Terms of Service</Text>
                  {' '}and{' '}
                  <Text style={{ color: C.primaryLight }}>Privacy Policy</Text>
                </Text>

                <Divider label="or sign up with" />

                <SocialBtn icon="🍎" label="Continue with Apple"  onPress={() => {}} />
                <SocialBtn icon="🟦" label="Continue with Google" onPress={() => {}} />
              </>
            )}
          </View>

          <View style={{ height: 40 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

// ── Password Strength Indicator ────────────────────────────────
function PasswordStrength({ password }: PasswordStrengthProps) {
  const getStrength = () => {
    if (!password) return { level: 0, label: '', color: C.border };
    if (password.length < 6)  return { level: 1, label: 'Weak',   color: C.error };
    if (password.length < 10) return { level: 2, label: 'Fair',   color: C.accent };
    if (!/[A-Z]/.test(password) || !/[0-9]/.test(password))
                               return { level: 3, label: 'Good',   color: '#FFB347' };
    return                            { level: 4, label: 'Strong', color: C.success };
  };

  const { level, label, color } = getStrength();
  if (!password) return null;

  return (
    <View style={styles.strengthWrap}>
      <View style={styles.strengthBars}>
        {[1, 2, 3, 4].map(i => (
          <View
            key={i}
            style={[
              styles.strengthBar,
              { backgroundColor: i <= level ? color : 'rgba(255,255,255,0.08)' },
            ]}
          />
        ))}
      </View>
      <Text style={[styles.strengthLabel, { color }]}>{label}</Text>
    </View>
  );
}

// ── Styles ─────────────────────────────────────────────────────
