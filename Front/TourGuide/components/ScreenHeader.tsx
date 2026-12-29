import React, { ReactNode } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { IconButton, Text } from './ui';

type Props = { title: string; onBack: () => void; action?: ReactNode };

// One-bar header for screens you go back from
export default function ScreenHeader({ title, onBack, action }: Props) {
  // Black extends under the status bar, so screens using this skip the 'top' safe-area edge
  const insets = useSafeAreaInsets();
  return (
    <View className="bg-black" style={{ paddingTop: insets.top }}>
      <View className="min-h-[60px] flex-row items-center">
        <IconButton icon="arrow-left" label="Go back" onPress={onBack} />
        <Text variant="heading" color="white" numberOfLines={2} className="flex-1 pr-5">{title}</Text>
        {action}
      </View>
    </View>
  );
}
