export const fonts = {
  medium: 'FigtreeMedium',
  bold: 'FigtreeBold',
  extraBold: 'FigtreeExtraBold',
} as const;

export const typography = {
  brand: { fontFamily: fonts.extraBold, fontSize: 40, lineHeight: 48 },
  number: { fontFamily: fonts.extraBold, fontSize: 32, lineHeight: 38.4 },
  title: { fontFamily: fonts.extraBold, fontSize: 24, lineHeight: 28.8 },
  highlight: { fontFamily: fonts.bold, fontSize: 20, lineHeight: 28 },
  heading: { fontFamily: fonts.bold, fontSize: 16, lineHeight: 22.4 },
  task: { fontFamily: fonts.bold, fontSize: 15, lineHeight: 21 },
  body: { fontFamily: fonts.medium, fontSize: 14, lineHeight: 19.6 },
  bodyBold: { fontFamily: fonts.bold, fontSize: 14, lineHeight: 19.6 },
  small: { fontFamily: fonts.medium, fontSize: 13, lineHeight: 18.2 },
  caption: { fontFamily: fonts.bold, fontSize: 12, lineHeight: 16.8 },
  compactCaption: { fontFamily: fonts.bold, fontSize: 10, lineHeight: 14 },
} as const;
