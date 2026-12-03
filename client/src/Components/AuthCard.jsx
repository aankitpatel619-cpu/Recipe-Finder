import { Box, Container, Paper, Typography } from "@mui/material";
import { ChefHatIcon } from "./BrandLogo";

/** Shared card used by the Login and Register pages */
const AuthCard = ({ title, subtitle, onSubmit, children, footer }) => (
  <Container maxWidth="xs" sx={{ py: { xs: 4, md: 8 } }}>
    <Paper
      elevation={0}
      component="form"
      onSubmit={onSubmit}
      sx={{
        p: { xs: 3, sm: 4 },
        width: "100%",
        borderRadius: 5,
        border: 1,
        borderColor: "divider",
        boxShadow: "0 18px 44px rgba(38,69,35,0.12)",
      }}
    >
      <Box sx={{ display: "flex", justifyContent: "center", color: "primary.main", mb: 1 }}>
        <ChefHatIcon size={48} />
      </Box>
      <Typography component="h1" align="center" sx={{ fontWeight: 800, fontSize: "1.9rem" }}>
        {title}
      </Typography>
      {subtitle && (
        <Typography align="center" color="text.secondary" sx={{ mt: 0.5, mb: 2 }}>
          {subtitle}
        </Typography>
      )}
      {children}
      {footer && (
        <Typography align="center" color="text.secondary" sx={{ mt: 3 }}>
          {footer}
        </Typography>
      )}
    </Paper>
  </Container>
);

export default AuthCard;
