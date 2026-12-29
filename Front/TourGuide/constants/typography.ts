import { fonts } from './theme';

// CMU Brand typefaces: Source Serif Pro for headlines, Open Sans for everything else.
export const FONTS = {
  ...fonts,
  // Legacy aliases, removed once chat.tsx moves to components/ui
  regular: fonts.serifRegular,
  semiBold: fonts.serifSemiBold,
  bold: fonts.serifBold,
};
