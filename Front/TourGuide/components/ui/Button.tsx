import React from 'react';
import { Pressable, PressableProps, View } from 'react-native';
import { palette } from '../../constants/theme';
import Icon, { IconName } from './Icon';
import Text from './Text';

const VARIANTS = {
  primary: { box: 'bg-cmu-red border-cmu-red', color: 'white' },
  outline: { box: 'border-black', color: 'black' },
  arrow: { box: 'border-cmu-red', color: 'black' }, // cmu.edu's call to action
} as const;

type Props = Omit<PressableProps, 'children'> & {
  label: string;
  variant?: keyof typeof VARIANTS;
  icon?: IconName;
};

export default function Button({ label, variant = 'primary', icon, className = '', ...props }: Props) {
  const { box, color } = VARIANTS[variant];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      className={`min-h-[48px] flex-row items-stretch border active:opacity-80 disabled:opacity-40 ${box} ${className}`}
      {...props}
    >
      {variant === 'arrow' && (
        <View className="w-12 items-center justify-center bg-cmu-red">
          <Icon name="arrow-up-right" color={palette.white} />
        </View>
      )}
      <View className={`flex-1 flex-row items-center gap-2 px-5 py-3 ${variant === 'arrow' ? '' : 'justify-center'}`}>
        {icon && <Icon name={icon} size={18} color={palette[color]} />}
        <Text variant="label" color={color} className="shrink">{label}</Text>
      </View>
    </Pressable>
  );
}
