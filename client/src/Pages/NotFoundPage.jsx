import { Link as RouterLink } from "react-router-dom";
import { Box, Button, Container, Typography } from "@mui/material";

/** Shown when the URL doesn't match any page */
const NotFoundPage = () => (
  <Container maxWidth="md" sx={{ py: { xs: 6, md: 10 } }}>
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
      <Typography
        component="p"
        aria-hidden="true"
        sx={{ fontWeight: 800, lineHeight: 1, color: "primary.main", fontSize: { xs: "6rem", md: "9rem" } }}
      >
        404
      </Typography>
      <Typography component="h1" sx={{ fontWeight: 700, fontSize: { xs: "1.8rem", md: "2.2rem" }, mb: 1 }}>
        This page isn&rsquo;t on the menu
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4, maxWidth: 460 }}>
        The page you&rsquo;re looking for may have been moved or removed. Head back home to find a recipe.
      </Typography>
      <Button variant="contained" component={RouterLink} to="/" size="large" sx={{ px: 4 }}>
        Go to homepage
      </Button>
    </Box>
  </Container>
);

export default NotFoundPage;
