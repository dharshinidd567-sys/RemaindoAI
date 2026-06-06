/**
 * RemindAI — OnboardingScreen.jsx
 * Handles all 3 onboarding slides with swipe + dot navigation.
 *
 * Dependencies:
 *   npx expo install expo-linear-gradient react-native-reanimated
 */

import React, { useRef, useState, useCallback } from 'react';
import {
  View,
  Text,
  Animated,
  FlatList,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  Platform,
  ViewToken,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import styles from './Onboardingscreen.styles';
import type { OnboardingScreenProps } from './onboardingscreen.types';

const { width, height } = Dimensions.get('window');

// ── Design Tokens ─────────────────────────────────────────────
const C = {
  bg:            '#0A0B1E',
  primary:       '#7C6FFF',
  primaryLight:  '#A89EFF',
  primaryDark:   '#5048E5',
  accent:        '#FF6B9D',
  accentTeal:    '#4ECDC4',
  accentAmber:   '#FFB347',
  cardPurple:    ['#6C63FF', '#9B93FF'] as const,
  cardPink:      ['#FF6B9D', '#FF9AC5'] as const,
  cardTeal:      ['#4ECDC4', '#6EEEE7'] as const,
  text:          '#FFFFFF',
  textSec:       'rgba(255,255,255,0.65)',
  textMuted:     'rgba(255,255,255,0.35)',
  border:        'rgba(255,255,255,0.1)',
  glass:         'rgba(255,255,255,0.07)',
  glassBorder:   'rgba(255,255,255,0.14)',
} as const;

type CardItem = {
  emoji: string;
  title: string;
  sub: string;
  colors: readonly [string, string, ...string[]];
};

type ChatItem = {
  from: 'ai' | 'user';
  text: string;
};

type FeatureItem = {
  emoji: string;
  label: string;
  sub: string;
};

type SlideData = {
  id: string;
  bgColors: readonly [string, string, ...string[]];
  title: string;
  desc: string;
  cards?: CardItem[];
  chat?: ChatItem[];
  features?: FeatureItem[];
};

// ── Slide Data ─────────────────────────────────────────────────
const SLIDES: SlideData[] = [
  {
    id: '1',
    bgColors: ['#0A0B1E', '#12103A'],
    title: 'Manage Your\nEntire Life in One App',
    desc: 'Reminders, tasks, habits, health, finance & family — all intelligently connected in one beautiful space.',
    cards: [
      { emoji: '🎯', title: '12 Tasks Done Today', sub: 'All-time record! 🔥', colors: C.cardPurple },
      { emoji: '💰', title: '₹42,500 Saved',       sub: '+18% this month',     colors: C.cardPink },
      { emoji: '🏃', title: '21-Day Streak',        sub: 'Morning workout ✓',   colors: C.cardTeal },
    ],
  },
  {
    id: '2',
    bgColors: ['#0A0B1E', '#1A0A2E'],
    title: 'Your Personal\nAI Life Manager',
    desc: "RemindAI predicts, reminds, and acts — before you even think about it. Like having a brilliant personal assistant.",
    chat: [
      { from: 'ai',   text: "Hey Arjun! Your passport expires next week. Want me to set up a renewal checklist? 🛂" },
      { from: 'user', text: "Yes! And remind me Saturday morning too 📅" },
      { from: 'ai',   text: "Done! Reminder set for Saturday 9 AM. Renewal checklist ready ✅" },
    ],
  },
  {
    id: '3',
    bgColors: ['#0A0B1E', '#0A1A2E'],
    title: 'Everything You Need,\nNothing You Don\'t',
    desc: '7 life categories. 20+ smart modules. 1 elegant app. Ready to transform your life?',
    features: [
      { emoji: '👨‍👩‍👧‍👦', label: 'Family Sync',   sub: 'Shared tasks & goals' },
      { emoji: '🔒',       label: 'Doc Vault',     sub: 'Secure & encrypted' },
      { emoji: '💊',       label: 'Health Hub',    sub: 'Meds, fitness, water' },
      { emoji: '📊',       label: 'Smart Finance', sub: 'Budget & track' },
    ],
  },
];

// ── Sub-components ─────────────────────────────────────────────

type MiniCardProps = {
  emoji: string;
  title: string;
  sub: string;
  colors: readonly [string, string, ...string[]];
  style?: StyleProp<ViewStyle>;
};

function MiniCard({ emoji, title, sub, colors, style }: MiniCardProps) {
  return (
    <LinearGradient colors={colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.miniCard, style]}>
      <Text style={styles.miniCardEmoji}>{emoji}</Text>
      <Text style={styles.miniCardTitle}>{title}</Text>
      <Text style={styles.miniCardSub}>{sub}</Text>
    </LinearGradient>
  );
}

type ChatBubbleProps = {
  from: 'ai' | 'user';
  text: string;
};

function ChatBubble({ from, text }: ChatBubbleProps) {
  const isAI = from === 'ai';
  return (
    <View style={[styles.bubble, isAI ? styles.bubbleAI : styles.bubbleUser]}>
      <Text style={styles.bubbleText}>{text}</Text>
    </View>
  );
}

type FeatureTileProps = {
  emoji: string;
  label: string;
  sub: string;
};

function FeatureTile({ emoji, label, sub }: FeatureTileProps) {
  return (
    <View style={styles.featureTile}>
      <Text style={styles.featureEmoji}>{emoji}</Text>
      <Text style={styles.featureLabel}>{label}</Text>
      <Text style={styles.featureSub}>{sub}</Text>
    </View>
  );
}

// ── Slide Illustration ─────────────────────────────────────────

type SlideIllustrationProps = {
  slide: SlideData;
};

function SlideIllustration({ slide }: SlideIllustrationProps) {
  if (slide.cards) {
    return (
      <View style={styles.illustration}>
        <MiniCard {...slide.cards[0]} style={styles.card1} />
        <MiniCard {...slide.cards[1]} style={styles.card2} />
        <MiniCard {...slide.cards[2]} style={styles.card3} />
      </View>
    );
  }
  if (slide.chat) {
    return (
      <View style={styles.chatBox}>
        <View style={styles.chatHeader}>
          <Text style={styles.chatHeaderEmoji}>🤖</Text>
          <Text style={styles.chatHeaderText}>RemindAI Assistant</Text>
        </View>
        {slide.chat.map((msg, i) => (
          <ChatBubble key={i} from={msg.from} text={msg.text} />
        ))}
      </View>
    );
  }
  if (slide.features) {
    return (
      <View style={styles.featureGrid}>
        {slide.features.map((f, i) => (
          <FeatureTile key={i} {...f} />
        ))}
      </View>
    );
  }
  return null;
}

// ── Main Component ─────────────────────────────────────────────
export default function OnboardingScreen({ navigation }: OnboardingScreenProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList<SlideData> | null>(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  const onViewRef = useRef(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    if (viewableItems.length > 0) {
      setActiveIndex(viewableItems[0].index ?? 0);
    }
  });
  const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 50 });

  const goNext = useCallback(() => {
    if (activeIndex < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({ index: activeIndex + 1, animated: true });
    } else {
      navigation?.navigate?.('Login');
    }
  }, [activeIndex, navigation]);

  const skipToLogin = useCallback(() => {
    navigation?.navigate?.('Login');
  }, [navigation]);

  const renderSlide = useCallback(({ item: slide }: { item: SlideData }) => (
    <LinearGradient
      colors={slide.bgColors}
      start={{ x: 0.1, y: 0 }}
      end={{ x: 0.9, y: 1 }}
      style={styles.slide}
    >
      <SlideIllustration slide={slide} />

      <View style={styles.slideText}>
        <Text style={styles.slideTitle}>{slide.title}</Text>
        <Text style={styles.slideDesc}>{slide.desc}</Text>
      </View>
    </LinearGradient>
  ), []);

  const isLast = activeIndex === SLIDES.length - 1;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* Slides */}
      <Animated.FlatList
        ref={flatListRef}
        data={SLIDES}
        keyExtractor={s => s.id}
        renderItem={renderSlide}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        onViewableItemsChanged={onViewRef.current}
        viewabilityConfig={viewConfigRef.current}
        scrollEventThrottle={16}
        style={styles.flatList}
      />

      {/* Dots + Buttons */}
      <View style={styles.footer}>
        {/* Dot Indicators */}
        <View style={styles.dots}>
          {SLIDES.map((_, i) => {
            const dotWidth = scrollX.interpolate({
              inputRange: [(i - 1) * width, i * width, (i + 1) * width],
              outputRange: [8, 24, 8],
              extrapolate: 'clamp',
            });
            const dotOpacity = scrollX.interpolate({
              inputRange: [(i - 1) * width, i * width, (i + 1) * width],
              outputRange: [0.3, 1, 0.3],
              extrapolate: 'clamp',
            });
            return (
              <Animated.View
                key={i}
                style={[styles.dot, { width: dotWidth, opacity: dotOpacity }]}
              />
            );
          })}
        </View>

        {/* CTA Button */}
        <TouchableOpacity onPress={goNext} activeOpacity={0.85}>
          <LinearGradient
            colors={[C.primary, C.primaryDark]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.btnPrimary}
          >
            <Text style={styles.btnPrimaryText}>
              {isLast ? 'Create Free Account →' : 'Continue →'}
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Skip / Sign In */}
        {!isLast ? (
          <TouchableOpacity onPress={skipToLogin} style={styles.skipWrap}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={skipToLogin} style={styles.skipWrap}>
            <Text style={styles.skipText}>
              Already have an account?{' '}
              <Text style={{ color: C.primaryLight, fontWeight: '700' }}>Sign In</Text>
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}


