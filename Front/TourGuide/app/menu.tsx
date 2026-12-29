import React, { useState } from 'react';
import { Linking, Pressable, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { TopBar } from '../components/AppHeader';
import FeedbackModal from '../components/FeedbackModal';
import { Icon, IconButton, Text } from '../components/ui';
import { ACCESSIBILITY_URL, LEGAL_URL, PRIVACY_POLICY_URL } from '../constants/links';
import { palette } from '../constants/theme';

type RowProps = { label: string; url?: string; onPress?: () => void };

function Row({ label, url, onPress }: RowProps) {
  return (
    <Pressable
      accessibilityRole={url ? 'link' : 'button'}
      accessibilityLabel={label}
      accessibilityHint={url && 'Opens in your browser'}
      className="min-h-[60px] flex-row items-center justify-between border-b border-white/25 py-4 active:opacity-60"
      onPress={url ? () => Linking.openURL(url) : onPress}
    >
      <Text variant="strong" color="white" className="shrink">{label}</Text>
      {url && <Icon name="box-arrow-up-right" size={16} color={palette.white} />}
    </Pressable>
  );
}

export default function MenuScreen() {
  const router = useRouter();
  const [feedbackVisible, setFeedbackVisible] = useState(false);

  return (
    <View className="flex-1 bg-black">
      <TopBar>
        <IconButton icon="x-lg" label="Close menu" onPress={() => router.back()} />
      </TopBar>
      <ScrollView contentContainerClassName="px-5 py-4">
        <Row label="About" onPress={() => router.replace('/info')} />
        <Row label="Feedback" onPress={() => setFeedbackVisible(true)} />
        <Row label="Privacy Policy" url={PRIVACY_POLICY_URL} />
        <Row label="Legal" url={LEGAL_URL} />
        <Row label="Accessibility" url={ACCESSIBILITY_URL} />
      </ScrollView>
      <FeedbackModal visible={feedbackVisible} onClose={() => setFeedbackVisible(false)} />
    </View>
  );
}
