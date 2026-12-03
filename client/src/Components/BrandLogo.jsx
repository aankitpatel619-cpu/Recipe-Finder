import { Link as RouterLink } from "react-router-dom";
import { Box, Typography } from "@mui/material";

// Chef hat with a leaf, drawn as an inline SVG so no image file is needed
export const ChefHatIcon = ({ size = 44, color = "currentColor" }) => (
  <Box
    component="svg"
    viewBox="0 0 64 56"
    width={size}
    height={size * 0.875}
    fill="none"
    stroke={color}
    strokeWidth="3.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    sx={{ flexShrink: 0 }}
  >
    <path d="M17 38C8 36 6 24 15 20C14 10 26 5 32 11C38 5 50 10 49 20C58 24 56 36 47 38" />
    <path d="M17 38V47C17 49 18.5 50.5 20.5 50.5H43.5C45.5 50.5 47 49 47 47V38" />
    <path
      d="M32 44C24 44 22 36 24 32C30 32 34 36 32 44ZM32 44C40 44 42 36 40 32C34 32 30 36 32 44Z"
      fill={color}
      stroke="none"
    />
  </Box>
);

/**
 * Logo + "Recipe Finder" wordmark that links to the home page.
 * light = true gives the white version used on the dark footer.
 */
const BrandLogo = ({ light = false, size = 44 }) => (
  <Box
    component={RouterLink}
    to="/"
    aria-label="Recipe Finder home"
    sx={{
      display: "inline-flex",
      alignItems: "center",
      gap: 1.5,
      textDecoration: "none",
      color: light ? "common.white" : "primary.dark",
    }}
  >
    <ChefHatIcon size={size} />
    <Typography
      component="span"
      sx={{
        fontWeight: 800,
        letterSpacing: "-0.02em",
        lineHeight: 1,
        fontSize: size * 0.62,
      }}
    >
      Recipe{" "}
      <Box component="span" sx={{ color: light ? "#8cc152" : "primary.main" }}>
        Finder
      </Box>
    </Typography>
  </Box>
);

export default BrandLogo;
