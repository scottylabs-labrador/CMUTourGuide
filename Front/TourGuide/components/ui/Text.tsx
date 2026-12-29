import React from 'react';
import { Text as RNText, TextProps } from 'react-native';

const VARIANTS = {
  display: 'font-serif-semi text-display',
  title: 'font-serif-semi text-title',
  heading: 'font-sans-bold text-heading',
  body: 'font-sans text-body',
  strong: 'font-sans-semi text-body',
  label: 'font-sans-semi text-label',
  caption: 'font-sans text-caption',
  tab: 'font-sans-semi text-tab',
};
const COLORS = { black: 'text-black', white: 'text-white', red: 'text-cmu-red', iron: 'text-iron' };
const HEADERS = ['display', 'title', 'heading'];

type Props = TextProps & { variant?: keyof typeof VARIANTS; color?: keyof typeof COLORS };

export default function Text({ variant = 'body', color = 'black', className = '', ...props }: Props) {
  return (
    <RNText
      accessibilityRole={HEADERS.includes(variant) ? 'header' : undefined}
      className={`${VARIANTS[variant]} ${COLORS[color]} ${className}`}
      {...props}
    />
  );
}
