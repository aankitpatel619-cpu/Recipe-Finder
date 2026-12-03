import { createTheme } from "@mui/material/styles";

// Shared colour tokens (also imported by components that need raw values)
export const COLORS = {
  ink: "#17361d", // headings
  forest: "#1f4a24", // dark green (footer, strong text)
  leaf: "#437a26", // primary actions
  fresh: "#8cc152", // accents on dark backgrounds
  mint: "#e4f0cf", // soft tiles
  mintLight: "#f0f7e2",
  page: "#f5faea",
  paper: "#fcfdf8",
};

const theme = createTheme({
  palette: {
    primary: { main: COLORS.leaf, dark: COLORS.forest, light: COLORS.fresh },
    secondary: { main: COLORS.mint },
    background: { default: COLORS.page, paper: "#ffffff" },
    text: { primary: COLORS.ink, secondary: "#4f6552" },
    divider: "rgba(31,74,36,0.14)",
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: '"Outfit", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 800, letterSpacing: "-0.02em" },
    h2: { fontWeight: 700, letterSpacing: "-0.02em" },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: COLORS.page,
          backgroundImage:
            "radial-gradient(60rem 38rem at -10% -8%, rgba(168,207,114,0.38), transparent 62%), radial-gradient(48rem 34rem at 108% 18%, rgba(168,207,114,0.26), transparent 62%)",
          backgroundAttachment: "fixed",
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, padding: "10px 22px" },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: "#ffffff",
          borderRadius: 14,
        },
      },
    },
    MuiChip: {
      styleOverrides: { root: { fontWeight: 600 } },
    },
  },
});

export default theme;
