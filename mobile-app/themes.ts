// themes/colors.ts
const dark = {
  primary: "#3d886f",
  secondary: "#424242",
  background: "#121212",
  foreground: "#ededed",
  muted: "#3d3d3d",
  destructive: "#c93d2c",
  black: "#000000",
  white: "#ffffff",
};

const light = {
  primary: "#2b9c76",
  secondary: "#fdfdfd",
  background: "#fdfdfd",
  foreground: "#343434",
  muted: "#f1f1f1",
  destructive: "#ce3323",
  black: "#000000",
  white: "#ffffff",
};

export const PADDINGS = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  full: "100%",
};

export const RADIUS = {
  xs: 2,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

export const THEMES = {
  dark: dark,
  light: light,
};

// change this to switch dark
export const COLORS = THEMES.dark;