export const COLORS = {
  deepPlum: "#4C2148",
  crimson: "#AA3150",
  lime: "#B6DB00",
  olive: "#A7AE70",
  brightYellow: "#F4F75C",
  blushPink: "#FFC2D1",
  cream: "#FCFAE4",
  skyBlue: "#36BDE2",
  freshGreen: "#6AC758",
  peach: "#FCA358",
  rose: "#D15A70",
} as const;

export const FONTS = {
  nunitoRegular: "Nunito_400Regular",
  nunitoSemiBold: "Nunito_600SemiBold",
  nunitoBold: "Nunito_700Bold",
  nunitoExtraBold: "Nunito_800ExtraBold",
  nunitoBlack: "Nunito_900Black",
  hindRegular: "HindSiliguri_400Regular",
  hindBold: "HindSiliguri_700Bold",
} as const;

export const RADIUS = {
  card: 16,
  button: 12,
  pill: 999,
} as const;

export const SHADOW = {
  card: {
    shadowColor: COLORS.deepPlum,
    shadowOpacity: 0.14,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 5 },
    elevation: 4,
  },
} as const;
