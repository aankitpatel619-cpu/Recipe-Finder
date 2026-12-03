import { Link as RouterLink } from "react-router-dom";
import { Box, Button, Container, Typography } from "@mui/material";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import SearchIcon from "@mui/icons-material/Search";
import { ChefHatIcon } from "../Components/BrandLogo";
import { Leaf, LeafSprig } from "../Components/Leaf";
import SectionHeading from "../Components/SectionHeading";
import HERO_DISH from "../Assests/hero-dish.jpg";
import STORY_IMAGE from "../Assests/story-herbs.jpg";
import { COLORS } from "../theme";

const FEATURES = [
  { title: "Wide variety of recipes", icon: <RestaurantMenuIcon sx={{ fontSize: 40 }} /> },
  { title: "Save your favorites", icon: <FavoriteBorderIcon sx={{ fontSize: 40 }} /> },
  { title: "Easy search & filters", icon: <SearchIcon sx={{ fontSize: 40 }} /> },
  { title: "Healthy & nutritious options", icon: <ChefHatIcon size={44} /> },
];

const AboutPage = () => (
  <>
    {/* Hero */}
    <Box sx={{ position: "relative", overflow: "hidden" }}>
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 7 } }}>
        <Box
          sx={{
            display: "grid",
            alignItems: "center",
            gap: { xs: 5, md: 4 },
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          }}
        >
          <Box>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
                px: 2,
                py: 0.75,
                mb: 2.5,
                borderRadius: 999,
                bgcolor: COLORS.mint,
                color: "primary.dark",
                fontWeight: 600,
              }}
            >
              <Box sx={{ position: "relative", width: 20, height: 20 }}>
                <Leaf size={20} color="#437a26" rotate={35} sx={{ position: "absolute", inset: 0 }} />
              </Box>
              About us
            </Box>
            <Typography
              component="h1"
              sx={{
                fontWeight: 800,
                lineHeight: 1.1,
                fontSize: { xs: "2.4rem", md: "3.3rem" },
                color: "text.primary",
              }}
            >
              Discover, Cook, Enjoy
              <Box component="span" sx={{ display: "block", color: "primary.main" }}>
                with Recipe Finder
              </Box>
            </Typography>
            <Typography sx={{ mt: 2.5, maxWidth: 460, fontSize: "1.15rem", color: "text.secondary" }}>
              We&rsquo;re on a mission to make your cooking journey easier, healthier and more delicious &mdash; one
              recipe at a time.
            </Typography>
          </Box>

          <Box sx={{ position: "relative", mx: "auto", width: "100%", maxWidth: 540 }}>
            <Box
              aria-hidden="true"
              sx={{
                position: "absolute",
                inset: { xs: "-4% -4% -8% 6%", md: "-8% -10% -10% 8%" },
                bgcolor: "#cfe5ad",
                borderRadius: "50% 50% 44% 56% / 56% 44% 56% 44%",
              }}
            />
            <Box
              component="img"
              src={HERO_DISH}
              alt="A bowl of pasta with tomatoes and fresh basil"
              sx={{
                position: "relative",
                display: "block",
                width: "100%",
                aspectRatio: "1 / 0.85",
                objectFit: "cover",
                objectPosition: "42% 50%",
                borderRadius: "52% 48% 56% 44% / 46% 54% 46% 54%",
                boxShadow: "0 24px 50px rgba(38,69,35,0.22)",
              }}
            />
            <Leaf size={40} rotate={-20} color="#6ea63a" sx={{ top: -12, left: 8 }} />
            <LeafSprig size={80} rotate={15} sx={{ bottom: -26, right: -16, display: { xs: "none", sm: "block" } }} />
          </Box>
        </Box>
      </Container>
    </Box>

    {/* Our story */}
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
      <Box
        sx={{
          display: "grid",
          alignItems: "center",
          gap: { xs: 4, md: 8 },
          gridTemplateColumns: { xs: "1fr", md: "0.9fr 1.1fr" },
        }}
      >
        <Box
          component="img"
          src={STORY_IMAGE}
          alt="Fresh basil plant next to a bottle of olive oil"
          loading="lazy"
          sx={{
            display: "block",
            width: "100%",
            maxWidth: 420,
            mx: "auto",
            aspectRatio: "1 / 0.9",
            objectFit: "cover",
            objectPosition: "50% 30%",
            borderRadius: "60% 40% 55% 45% / 50% 58% 42% 50%",
            border: "3px solid #8cc152",
            boxShadow: "0 18px 40px rgba(38,69,35,0.16)",
          }}
        />
        <Box>
          <SectionHeading sx={{ justifyContent: "flex-start", mb: 3 }}>Our Story</SectionHeading>
          <Typography sx={{ fontSize: "1.1rem", lineHeight: 1.8, color: "text.primary", maxWidth: 560 }}>
            Recipe Finder was born from a simple idea &mdash; to help food lovers find the best recipes quickly and
            easily. Whether you&rsquo;re a beginner in the kitchen or a seasoned chef, our platform brings together
            delicious recipes, helpful tips and a love for good food.
          </Typography>
        </Box>
      </Box>
    </Container>

    {/* Features */}
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      <SectionHeading icon sx={{ mb: 4 }}>
        Our Features
      </SectionHeading>
      <Box
        component="ul"
        sx={{
          listStyle: "none",
          m: 0,
          p: 0,
          display: "grid",
          gap: 2.5,
          gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
        }}
      >
        {FEATURES.map((f) => (
          <Box
            component="li"
            key={f.title}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 1.5,
              minHeight: 150,
              px: 2,
              py: 3,
              textAlign: "center",
              borderRadius: 5,
              bgcolor: COLORS.mint,
              color: "primary.dark",
            }}
          >
            {f.icon}
            <Typography sx={{ fontWeight: 600, fontSize: "1.05rem", lineHeight: 1.3 }}>{f.title}</Typography>
          </Box>
        ))}
      </Box>
    </Container>

    {/* Closing call to action */}
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        mt: { xs: 4, md: 6 },
        py: { xs: 6, md: 8 },
        px: 2,
        textAlign: "center",
        bgcolor: "#dcecc0",
      }}
    >
      <LeafSprig size={90} rotate={-10} sx={{ left: { xs: -30, md: 40 }, bottom: -20 }} />
      <LeafSprig size={90} rotate={10} sx={{ right: { xs: -30, md: 40 }, bottom: -20 }} />
      <Box sx={{ position: "relative" }}>
        <Typography component="h2" sx={{ fontWeight: 700, fontSize: { xs: "1.6rem", md: "2.1rem" }, color: "text.primary" }}>
          Let&rsquo;s cook something amazing together!
        </Typography>
        <Typography sx={{ mt: 1, mb: 3, color: "text.secondary" }}>
          Explore recipes, save your favorites and enjoy the joy of cooking.
        </Typography>
        <Button component={RouterLink} to="/" variant="contained" size="large" startIcon={<SearchIcon />} sx={{ px: 4 }}>
          Find a recipe
        </Button>
      </Box>
    </Box>
  </>
);

export default AboutPage;
