// Single source for design tokens, shared by the app and tailwind.config.js.
// Values: brand.cmu.edu, or measured on cmu.edu at phone width (Dec 2026).
module.exports = {
  palette: {
    red: '#C41230',      // Carnegie Red
    black: '#000000',
    white: '#FFFFFF',
    iron: '#6D6E71',     // Iron Gray
    steel: '#E0E0E0',    // Steel Gray, borders
    charcoal: '#222222', // cmu.edu name bar
    mist: '#F2F2F2',     // cmu.edu section background
  },
  fonts: {
    serifRegular: 'SourceSerifPro_400Regular',
    serifSemiBold: 'SourceSerifPro_600SemiBold',
    serifBold: 'SourceSerifPro_700Bold',
    sansRegular: 'OpenSans_400Regular',
    sansSemiBold: 'OpenSans_600SemiBold',
    sansBold: 'OpenSans_700Bold',
  },
  // [size, line height]
  type: {
    display: ['40px', '48px'],
    title: ['32px', '38px'],
    heading: ['18px', '27px'],
    body: ['16px', '27px'],
    label: ['14px', '17px'],
    caption: ['14px', '21px'],
    tab: ['11px', '14px'],
  },
};
