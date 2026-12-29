import React from 'react';
import { Pressable, View, ViewProps } from 'react-native';

type Props = ViewProps & { onPress?: () => void };

export default function Card({ className = '', onPress, ...props }: Props) {
  const box = `bg-white border border-steel overflow-hidden ${className}`;
  if (!onPress) return <View className={box} {...props} />;
  return <Pressable accessibilityRole="button" onPress={onPress} className={`${box} active:opacity-80`} {...props} />;
}
