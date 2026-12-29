import React from 'react';
import { Pressable, PressableProps } from 'react-native';
import { palette } from '../../constants/theme';
import Icon, { IconName } from './Icon';

type Props = Omit<PressableProps, 'children'> & { icon: IconName; label: string; size?: number; color?: string };

export default function IconButton({ icon, label, size = 24, color = palette.white, ...props }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      className="h-[60px] w-[60px] items-center justify-center active:opacity-60 disabled:opacity-40"
      {...props}
    >
      <Icon name={icon} size={size} color={color} />
    </Pressable>
  );
}
