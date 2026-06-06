/**
 * RemindAI — SplashScreen.jsx
 * React Native component (Expo compatible)
 * Dependencies: react-native, @react-native-reanimated/library (or expo-linear-gradient)
 *
 * Install:
 *   npx expo install expo-linear-gradient react-native-reanimated
 */

import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const COLORS = {
  bg:           '#0A0B1E',
  bgMid:        '#1B1240',
  bgEnd:        '#0D1A3E',
  primary:      '#7C6FFF',
  primaryLight: '#A89EFF',
  accent:       '#FF6B9D',
  textMuted:    'rgba(255,255,255,0.35)',
  white:        '#FFFFFF',
};

import type { NativeStackScreenProps } from '@react-navigation/native-stack';

type SplashScreenProps = NativeStackScreenProps<any, 'Splash'>;

export default function SplashScreen({ navigation }: SplashScreenProps) {
  // ── Animations ──────────────────────────────────────────────
  const orbScaleRef    = useRef(new Animated.Value(0.6));
  const orbOpacityRef  = useRef(new Animated.Value(0));
  const titleYRef      = useRef(new Animated.Value(30));
  const titleOpacityRef= useRef(new Animated.Value(0));
  const subOpacityRef  = useRef(new Animated.Value(0));
  const loaderWidthRef = useRef(new Animated.Value(0));
  const ring1ScaleRef  = useRef(new Animated.Value(0.8));
  const ring1OpacityRef= useRef(new Animated.Value(0));
  const ring2ScaleRef  = useRef(new Animated.Value(0.7));
  const ring2OpacityRef= useRef(new Animated.Value(0));

  useEffect(() => {
    // Ensure Animated.Values are extensible (some environments freeze objects)
    const ensureExtensible = (ref: React.MutableRefObject<Animated.Value>) => {
      const v = ref.current as any;
      if (v && typeof Object.isExtensible === 'function' && !Object.isExtensible(v)) {
        const current = typeof v.__getValue === 'function' ? v.__getValue() : 0;
        ref.current = new Animated.Value(current);
      }
    };

    ensureExtensible(orbScaleRef);
    ensureExtensible(orbOpacityRef);
    ensureExtensible(titleYRef);
    ensureExtensible(titleOpacityRef);
    ensureExtensible(subOpacityRef);
    ensureExtensible(loaderWidthRef);
    ensureExtensible(ring1ScaleRef);
    ensureExtensible(ring1OpacityRef);
    ensureExtensible(ring2ScaleRef);
    ensureExtensible(ring2OpacityRef);

    // Sequence: rings → orb → title → subtitle → loader → navigate
    Animated.sequence([
      // Rings fade in
      Animated.parallel([
        Animated.timing(ring1OpacityRef.current, { toValue: 1, duration: 600, useNativeDriver: false }),
        Animated.spring(ring1ScaleRef.current,   { toValue: 1, tension: 60, friction: 7, useNativeDriver: false }),
        Animated.timing(ring2OpacityRef.current, { toValue: 1, duration: 600, delay: 150, useNativeDriver: false }),
        Animated.spring(ring2ScaleRef.current,   { toValue: 1, tension: 60, friction: 8, useNativeDriver: false, delay: 150 }),
      ]),
      // Orb pops in
      Animated.parallel([
        Animated.timing(orbOpacityRef.current,   { toValue: 1, duration: 400, useNativeDriver: false }),
        Animated.spring(orbScaleRef.current,     { toValue: 1, tension: 70, friction: 6, useNativeDriver: false }),
      ]),
      // Title slides up
      Animated.parallel([
        Animated.timing(titleOpacityRef.current, { toValue: 1, duration: 500, useNativeDriver: false }),
        Animated.spring(titleYRef.current,       { toValue: 0, tension: 80, friction: 8, useNativeDriver: false }),
      ]),
      // Subtitle fades
      Animated.timing(subOpacityRef.current,     { toValue: 1, duration: 400, useNativeDriver: false }),
      // Loader sweeps
      Animated.timing(loaderWidthRef.current,    { toValue: 1, duration: 1800, useNativeDriver: false }),
    ]).start(() => {
      // Navigate to Onboarding after splash completes — replace so splash is removed from history
      setTimeout(() => navigation?.replace?.('Onboarding1'), 200);
    });

    // Floating pulse for rings
    const floatLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(ring1ScaleRef.current, { toValue: 1.05, duration: 1500, useNativeDriver: false }),
        Animated.timing(ring1ScaleRef.current, { toValue: 1.0,  duration: 1500, useNativeDriver: false }),
      ])
    );
    setTimeout(() => floatLoop.start(), 1800);

    return () => floatLoop.stop();
  }, []);

  const loaderWidthInterp = loaderWidthRef.current.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <LinearGradient
      colors={[COLORS.bg, COLORS.bgMid, COLORS.bgEnd]}
      start={{ x: 0.1, y: 0 }}
      end={{ x: 0.9, y: 1 }}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* Decorative Rings */}
      <Animated.View
        style={[
          styles.ring,
          styles.ring1,
          { opacity: ring1OpacityRef.current, transform: [{ scale: ring1ScaleRef.current }] },
        ]}
      />
      <Animated.View
        style={[
          styles.ring,
          styles.ring2,
          { opacity: ring2OpacityRef.current, transform: [{ scale: ring2ScaleRef.current }] },
        ]}
      />

      {/* Center Content */}
      <View style={styles.center}>
        {/* Orb */}
        <Animated.View
          style={[
            styles.orbWrap,
            { opacity: orbOpacityRef.current, transform: [{ scale: orbScaleRef.current }] },
          ]}
        >
          <LinearGradient
            colors={['#B8B0FF', COLORS.primary, '#4A3FBF']}
            start={{ x: 0.3, y: 0.2 }}
            end={{ x: 0.8, y: 0.9 }}
            style={styles.orb}
          >
            <Text style={styles.orbEmoji}>🔔</Text>
          </LinearGradient>
        </Animated.View>

        {/* Title */}
        <Animated.View style={{ opacity: titleOpacityRef.current, transform: [{ translateY: titleYRef.current }] }}>
          <Text style={styles.title}>
            Remind<Text style={styles.titleAccent}>AI</Text>
          </Text>
        </Animated.View>

        {/* Subtitle */}
        <Animated.Text style={[styles.subtitle, { opacity: subOpacityRef.current }]}>
          Your intelligent reminder companion
        </Animated.Text>

        {/* Loader */}
        <View style={styles.loaderBg}>
          <Animated.View style={styles.loaderFg}>
            <LinearGradient
              colors={[COLORS.primary, COLORS.accent]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.loaderGrad, { width: loaderWidthInterp }]}
            />
          </Animated.View>
        </View>
      </View>

      {/* Version tag */}
      <Text style={styles.version}>v1.0.0 · Made with ❤️</Text>
    </LinearGradient>
  );
}

const ORB_SIZE   = 160;
const RING1_SIZE = 320;
const RING2_SIZE = 260;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ── Rings ──────────────────────────────────────────────
  ring: {
    position: 'absolute',
    borderRadius: 9999,
    borderStyle: 'solid',
    top: '50%',
    left: '50%',
  },
  ring1: {
    width: RING1_SIZE,
    height: RING1_SIZE,
    marginTop: -(RING1_SIZE / 2),
    marginLeft: -(RING1_SIZE / 2),
    borderWidth: 1,
    borderColor: 'rgba(108,99,255,0.18)',
  },
  ring2: {
    width: RING2_SIZE,
    height: RING2_SIZE,
    marginTop: -(RING2_SIZE / 2),
    marginLeft: -(RING2_SIZE / 2),
    borderWidth: 1,
    borderColor: 'rgba(108,99,255,0.12)',
  },

  // ── Center ─────────────────────────────────────────────
  center: {
    alignItems: 'center',
    zIndex: 1,
  },
  orbWrap: {
    marginBottom: 28,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 40,
    elevation: 20,
  },
  orb: {
    width: ORB_SIZE,
    height: ORB_SIZE,
    borderRadius: ORB_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orbEmoji: {
    fontSize: 64,
  },

  // ── Text ───────────────────────────────────────────────
  title: {
    fontFamily: 'System', // swap with 'Outfit-ExtraBold' after font setup
    fontSize: 40,
    fontWeight: '800',
    color: COLORS.white,
    letterSpacing: -1.5,
    textAlign: 'center',
  },
  titleAccent: {
    color: COLORS.primaryLight,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textMuted,
    marginTop: 8,
    letterSpacing: 0.4,
    textAlign: 'center',
  },

  // ── Loader ─────────────────────────────────────────────
  loaderBg: {
    width: 120,
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 10,
    marginTop: 48,
    overflow: 'hidden',
  },
  loaderFg: {
    flex: 1,
    overflow: 'hidden',
    borderRadius: 10,
  },
  loaderGrad: {
    height: '100%',
    borderRadius: 10,
  },

  // ── Footer ─────────────────────────────────────────────
  version: {
    position: 'absolute',
    bottom: 36,
    fontSize: 11,
    color: 'rgba(255,255,255,0.2)',
    letterSpacing: 0.3,
  },
});