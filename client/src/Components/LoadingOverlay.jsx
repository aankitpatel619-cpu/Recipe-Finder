import { CircularProgress, Box, Typography } from "@mui/material";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";

const LoadingOverlay = ({ text = "Cooking up recipes..." }) => (
  <Box
    role="status"
    aria-live="polite"
    sx={{
      position: "fixed",
      inset: 0,
      zIndex: (theme) => theme.zIndex.modal,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 2,
      bgcolor: "rgba(245,250,234,0.88)",
      backdropFilter: "blur(4px)",
    }}
  >
    <Box sx={{ position: "relative", display: "inline-flex" }}>
      <CircularProgress size={84} thickness={3} />
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "primary.main",
          "@keyframes pulse": {
            "0%, 100%": { transform: "scale(1)", opacity: 1 },
            "50%": { transform: "scale(1.25)", opacity: 0.6 },
          },
          "& svg": { animation: "pulse 1.2s ease-in-out infinite" },
        }}
      >
        <RestaurantMenuIcon fontSize="large" />
      </Box>
    </Box>
    <Typography
      variant="subtitle1"
      color="text.secondary"
      sx={{ fontWeight: 600 }}
    >
      {text}
    </Typography>
  </Box>
);

export default LoadingOverlay;