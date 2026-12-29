import React, { ReactNode } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Lettermark from '../assets/images/brand/cmu-lettermark-white.svg';
import { IconButton, Text } from './ui';

// cmu.edu's black bar: red lettermark box on the left, menu button on the right
export function TopBar({ children }: { children: ReactNode }) {
  const insets = useSafeAreaInsets();
  return (
    <View className="bg-black" style={{ paddingTop: insets.top }}>
      <View className="flex-row justify-between">
        <View
          accessible
          accessibilityRole="image"
          accessibilityLabel="Carnegie Mellon University"
          className="h-[60px] w-[132px] items-center justify-center bg-cmu-red"
        >
          <Lettermark width={92} height={32} />
        </View>
        {children}
      </View>
    </View>
  );
}

type Props = { title: string; action?: ReactNode };

export default function AppHeader({ title, action }: Props) {
  const router = useRouter();
  return (
    <View>
      <TopBar>
        <IconButton icon="list" size={36} label="Open menu" onPress={() => router.navigate('/menu')} />
      </TopBar>
      <View className="min-h-[60px] flex-row items-center bg-charcoal pl-5">
        <Text variant="heading" color="white" className="flex-1">{title}</Text>
        {action}
      </View>
    </View>
  );
}
