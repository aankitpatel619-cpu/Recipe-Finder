import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  Box,
  Container,
  Divider,
  IconButton,
  InputAdornment,
  Link,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import MailOutlinedIcon from "@mui/icons-material/MailOutlined";
import SendIcon from "@mui/icons-material/Send";
import FavoriteIcon from "@mui/icons-material/Favorite";
import BrandLogo from "./BrandLogo";
import SocialLinks from "./SocialLinks";
import { COLORS } from "../theme";

const FOOTER_BG = COLORS.forest;
const ACCENT = COLORS.fresh;
const LINE = "rgba(160,200,110,0.35)";

const QUICK_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

// "category" values match the categories used by the recipe API
const CATEGORIES = [
  { label: "Breakfast", category: "Breakfast" },
  { label: "Seafood", category: "Seafood" },
  { label: "Vegetarian", category: "Vegetarian" },
  { label: "Desserts", category: "Dessert" },
];

const linkSx = {
  color: "rgba(255,255,255,0.85)",
  textDecoration: "none",
  fontSize: "1rem",
  "&:hover": { color: ACCENT, textDecoration: "underline" },
};

const ColumnTitle = ({ children }) => (
  <Typography component="h2" sx={{ fontWeight: 700, fontSize: "1.15rem", mb: 2 }}>
    {children}
  </Typography>
);

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  // No backend yet: connect this to your newsletter API/service
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
     <Box component="footer" sx={{ position: "relative" }}>
      {/* Wavy top edge */}
      <Box
        component="svg"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
        sx={{ display: "block", width: "100%", height: { xs: 40, md: 90 }, mb: "-1px" }}
      >
        <path d="M0 120V60C200 10 420 0 640 30C900 66 1150 40 1440 6V120Z" fill="#a8cf72" opacity="0.45" />
        <path d="M0 120V80C240 20 480 20 720 56C960 92 1200 56 1440 36V120Z" fill={FOOTER_BG} />
      </Box>

      <Box sx={{ bgcolor: FOOTER_BG, color: "common.white", pt: { xs: 2, md: 3 }, pb: 3 }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "grid",
              gap: { xs: 4, md: 0 },
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1.3fr 0.8fr 0.9fr 1.4fr" },
              "& > div": { px: { md: 4 } },
              "& > div:first-of-type": { pl: 0 },
              "& > div:last-of-type": { pr: 0 },
              "& > div:not(:first-of-type)": { borderLeft: { md: `1px solid ${LINE}` } },
            }}
          >
            {/* Brand */}
            <Box>
              <BrandLogo light size={40} />
              <Typography sx={{ mt: 2, fontSize: "1.05rem", lineHeight: 1.5, opacity: 0.9 }}>
                Discover delicious recipes for every mood!{" "}
                <FavoriteIcon sx={{ fontSize: 18, color: ACCENT, verticalAlign: "text-bottom" }} />
              </Typography>
              <Box sx={{ mt: 2.5 }}>
                <SocialLinks variant="dark" size={38} />
              </Box>
            </Box>

            {/* Quick links */}
            <Box component="nav" aria-label="Quick links">
              <ColumnTitle>Quick Links</ColumnTitle>
              <Stack spacing={1.5}>
                {QUICK_LINKS.map((l) => (
                  <Link key={l.label} component={RouterLink} to={l.to} sx={linkSx}>
                    {l.label}
                  </Link>
                ))}
              </Stack>
            </Box>

            {/* Categories */}
            <Box component="nav" aria-label="Recipe categories">
              <ColumnTitle>Categories</ColumnTitle>
              <Stack spacing={1.5}>
                {CATEGORIES.map((c) => (
                  <Link
                    key={c.label}
                    component={RouterLink}
                    to={`/?category=${encodeURIComponent(c.category)}`}
                    sx={linkSx}
                  >
                    {c.label}
                  </Link>
                ))}
              </Stack>
            </Box>

            {/* Newsletter */}
            <Box>
              <ColumnTitle>Stay Connected</ColumnTitle>
              <Typography sx={{ mb: 2, opacity: 0.9 }}>Get tasty recipes &amp; updates!</Typography>
              <Box component="form" onSubmit={handleSubscribe}>
                <TextField
                  type="email"
                  fullWidth
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSubscribed(false);
                  }}
                  slotProps={{
                    htmlInput: { "aria-label": "Email address" },
                    input: {
                      startAdornment: (
                        <InputAdornment position="start" sx={{ ml: 1 }}>
                          <MailOutlinedIcon sx={{ color: FOOTER_BG }} />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            type="submit"
                            aria-label="Subscribe"
                            sx={{
                              bgcolor: "primary.main",
                              color: "common.white",
                              "&:hover": { bgcolor: "#356420" },
                            }}
                          >
                            <SendIcon fontSize="small" />
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 999,
                      bgcolor: "common.white",
                      pr: 0.75,
                      "& fieldset": { border: "none" },
                    },
                  }}
                />
              </Box>
              {subscribed && (
                <Typography role="status" sx={{ mt: 1.5, color: ACCENT, fontWeight: 600 }}>
                  Thanks for subscribing!
                </Typography>
              )}
            </Box>
          </Box>

          <Divider sx={{ my: 4, borderColor: LINE }} />

          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", sm: "center" }}
            spacing={1}
            sx={{ opacity: 0.9 }}
          >
            <Typography variant="body2">
              © {new Date().getFullYear()} Recipe Finder. All rights reserved by Ankit Patel.
            </Typography>
            <Stack direction="row" spacing={0.75} alignItems="center">
              <Typography variant="body2">Made with</Typography>
              <FavoriteIcon sx={{ fontSize: 18, color: ACCENT }} />
              <Typography variant="body2">for food lovers</Typography>
            </Stack>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
};

export default Footer;