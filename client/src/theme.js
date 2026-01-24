import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      light: "#B2D293",
      main: "#4D783E",
      dark: "#0A3317",
      contrastText: "#fff",
    },
    secondary: {
      main: "#F9FFA1",
      contrastText: "#1A2F16",
    },
    background: {
      default: "#4D783E",
      paper: "#ffffff",
    },
    text: {
      default: "#000",
      primary: "#eae8e8ff", // Deep forest green for readability
      secondary: "#4D783E",
    },
    action: {
      isHover: "#a9f21b",
    },
    error: { main: "#D63031" },
    warning: { main: "#FDCB6E" },
    info: { main: "#74B9FF" },
    success: { main: "#00B894" },
  },
  typography: {
    // "Outfit" is a premium-feeling geometric font
    fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
    h1: { fontFamily: '"Outfit", sans-serif', fontWeight: 700 },
    h2: { fontFamily: '"Outfit", sans-serif', fontWeight: 700 },
    h3: { fontFamily: '"Outfit", sans-serif', fontWeight: 600 },
    h4: { fontFamily: '"Outfit", sans-serif', fontWeight: 600 },
    h5: { fontFamily: '"Outfit", sans-serif', fontWeight: 600 },
    h6: { fontFamily: '"Outfit", sans-serif' },
    button: {
      fontFamily: '"Outfit", sans-serif',
      fontWeight: 600,
      textTransform: "none",
      fontSize: "0.95rem",
    },
    body1: {
      fontFamily: '"Outfit", sans-serif',
      fontWeight: 500,
      fontSize: "1rem",
      letterSpacing: 1,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 50,
          padding: "8px 20px",
          boxShadow: "none",
          "&:hover": {
            boxShadow: "0px 8px 20px rgba(77, 120, 62, 0.2)",
          },
        },
        containedPrimary: {
          background: "#d0d926",
          color: "#000000",
          fontWeight: 600,
          letterSpacing: 1,
        },
        containedSecondary: {
          background: "#F9FFA1",
          color: "#0A3317",
          "&:hover": {
            background: "#EFF68E",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 24,
          border: "1px solid #E9EDC9",
          boxShadow: "0 4px 24px rgba(10, 51, 23, 0.04)",
        },
      },
    },
  },
});

export default theme;
