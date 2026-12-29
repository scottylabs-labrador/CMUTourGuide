import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SHADOWS } from '../constants/layout';
import { palette } from '../constants/theme';
import { Icon, IconName, Text } from './ui';

// [icon, icon when open]
const ICONS: Record<string, [IconName, IconName]> = {
  index: ['house', 'house-fill'],
  buildings: ['building', 'building-fill'],
  blogs: ['newspaper', 'newspaper'],
  profile: ['person', 'person-fill'],
};
const BAR_HEIGHT = 64;
const MAX_FONT_SCALE = 1.3; // labels must fit the bar

const bottomGap = (inset: number) => Math.max(inset - 10, 12);

// Bottom padding a tab screen needs to scroll clear of the floating bar
export function useTabBarSpace() {
  return bottomGap(useSafeAreaInsets().bottom) + BAR_HEIGHT + 24;
}

export default function TabBar({ state, descriptors, navigation, insets }: BottomTabBarProps) {
  const router = useRouter();

  const tabs = state.routes.map((route, index) => {
    const focused = state.index === index;
    const label = descriptors[route.key].options.title ?? route.name;

    const onPress = () => {
      const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
      if (focused || event.defaultPrevented) return;
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      navigation.navigate(route.name, route.params);
    };

    return (
      <Pressable
        key={route.key}
        accessibilityRole="tab"
        accessibilityState={{ selected: focused }}
        accessibilityLabel={label}
        onPress={onPress}
        className={`h-[52px] flex-1 items-center justify-center gap-1 rounded-full active:opacity-60 ${focused ? 'bg-white/20' : ''}`}
      >
        <Icon name={ICONS[route.name][focused ? 1 : 0]} size={20} color={palette.white} />
        <Text variant="tab" color="white" numberOfLines={1} adjustsFontSizeToFit maxFontSizeMultiplier={MAX_FONT_SCALE}>{label}</Text>
      </Pressable>
    );
  });

  const openCamera = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.navigate('/camera');
  };

  return (
    <View pointerEvents="box-none" className="absolute inset-x-4 h-20 justify-end" style={{ bottom: bottomGap(insets.bottom) }}>
      {/* Blurred pill; the tint keeps white labels readable over any screen */}
      <View className="absolute inset-x-0 bottom-0 overflow-hidden rounded-full border border-white/15" style={{ height: BAR_HEIGHT }}>
        <BlurView tint="dark" intensity={40} style={StyleSheet.absoluteFill} />
        <View className="flex-1 bg-charcoal/80" />
      </View>
      <View pointerEvents="box-none" accessibilityRole="tablist" className="flex-row items-end gap-1 px-1.5 pb-1.5">
        {tabs.slice(0, 2)}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Scan a building"
          onPress={openCamera}
          className="h-[72px] w-[72px] items-center justify-center gap-0.5 rounded-full bg-cmu-red active:opacity-80"
          style={SHADOWS.card}
        >
          <Icon name="camera-fill" size={26} color={palette.white} />
          <Text variant="tab" color="white" maxFontSizeMultiplier={MAX_FONT_SCALE}>Scan</Text>
        </Pressable>
        {tabs.slice(2)}
      </View>
    </View>
  );
}
