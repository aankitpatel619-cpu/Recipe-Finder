import { Box, Typography } from "@mui/material";
import { Leaf } from "./Leaf";

/** Centered heading with a thin line on each side (used on the About page) */
const SectionHeading = ({ children, icon = false, component = "h2", sx = {} }) => (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: { xs: 1.5, md: 2.5 },
      ...sx,
    }}
  >
    <Box aria-hidden="true" sx={{ flex: 1, maxWidth: 120, height: "2px", bgcolor: "primary.dark", opacity: 0.65 }} />
    <Typography
      component={component}
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 1,
        fontWeight: 700,
        fontSize: { xs: "1.5rem", md: "2rem" },
        color: "text.primary",
      }}
    >
      {icon && (
        <Box component="span" aria-hidden="true" sx={{ position: "relative", width: 28, height: 28, display: "inline-block" }}>
          <Leaf size={28} color="#437a26" rotate={35} sx={{ position: "absolute", inset: 0 }} />
        </Box>
      )}
      {children}
    </Typography>
    <Box aria-hidden="true" sx={{ flex: 1, maxWidth: 120, height: "2px", bgcolor: "primary.dark", opacity: 0.65 }} />
  </Box>
);

export default SectionHeading;
