/**
 * WalkWith 同行 — v4 Complete Design System tokens.
 * Extracted from WalkWith v4.fig.
 */

export const colors = {
  // Brand & Header Surfaces (WalkWith v4 print system)
  ink: "#16211D",
  deepGreen: "#1D3C2F",
  primaryGreen: "#2B6047",
  primaryGreenDark: "#1C4130",
  plum: "#2A2036",

  // Paper & Card Surfaces
  paper: "#EDEAE1",
  paperDeep: "#E3DED2",
  card: "#FAF8F2",
  white: "#FFFFFF",
  wash: "#F3F0E7",

  // Text
  body: "#232C27",
  muted: "#4A5148",
  subtle: "#636962",
  headerMuted: "#C3CBC5",

  // Semantic Accents
  accent: "#A33427",
  accentDark: "#7B2419",
  accentWash: "#F9E9E7",
  dangerWash: "#FAE0DB",

  gold: "#8F5E0E",
  goldWash: "#FBF1DA",
  goldBorder: "#D6B87A",

  greenWash: "#E5F1EA",
  greenSoft: "#D9F0E3",
  sage: "#DDE2D7",
  sageDark: "#94A28D",
  success: "#2B6047",
  successWash: "#E5F1EA",

  plumWash: "#EFE9F5",

  // Lines & Slabs
  line: "#E0DAD0",
  lineStrong: "#D5CFC4",
  lineGreen: "#D4DDD8",
  neutralSlab: "#D5CFC4",
  starOff: "#D3CEC0",
  watermark: "rgba(255, 255, 255, 0.06)",
  scrim: "rgba(22, 32, 27, 0.58)",
} as const;

export const fonts = {
  display: "NotoSerifTC_900Black",
  display700: "NotoSerifTC_700Bold",
  ui: "NotoSansTC_400Regular",
  uiMedium: "NotoSansTC_500Medium",
  uiBold: "NotoSansTC_700Bold",
} as const;

export const typography = {
  display: {
    fontFamily: fonts.display,
    fontSize: 40,
    lineHeight: 52,
    letterSpacing: 1,
    color: colors.paper,
  },
  h1: {
    fontFamily: fonts.display,
    fontSize: 32,
    lineHeight: 42,
    letterSpacing: 0.5,
    color: colors.body,
  },
  h2: {
    fontFamily: fonts.display,
    fontSize: 24,
    lineHeight: 33,
    letterSpacing: 0.3,
    color: colors.body,
  },
  h3: {
    fontFamily: fonts.uiBold,
    fontSize: 19,
    lineHeight: 27,
    color: colors.body,
  },
  body: {
    fontFamily: fonts.ui,
    fontSize: 17,
    lineHeight: 26,
    color: colors.body,
  },
  bodyStrong: {
    fontFamily: fonts.uiMedium,
    fontSize: 17,
    lineHeight: 26,
    color: colors.body,
  },
  small: {
    fontFamily: fonts.ui,
    fontSize: 15,
    lineHeight: 22,
    color: colors.muted,
  },
  label: {
    fontFamily: fonts.uiMedium,
    fontSize: 15,
    lineHeight: 21,
    color: colors.muted,
  },
  button: {
    fontFamily: fonts.uiBold,
    fontSize: 19,
    lineHeight: 25,
    letterSpacing: 0.4,
    color: colors.white,
  },
  price: {
    fontFamily: fonts.uiBold,
    fontSize: 24,
    lineHeight: 30,
    color: colors.accent,
  },
} as const;

export const layout = {
  buttonHeight: 96,
  slab: 8,
  cardSlab: 3,
  rowHeight: 84,
  radius: 8,
  cardRadius: 8,
  pagePadding: 18,
  headerMinHeight: 156,
} as const;
