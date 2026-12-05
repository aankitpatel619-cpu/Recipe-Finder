import { useEffect, useState, useRef } from "react";
import { Link as RouterLink, useSearchParams } from "react-router-dom";
import { Box, Chip, Container, Pagination, Stack, Typography } from "@mui/material";
import SearchOffIcon from "@mui/icons-material/SearchOff";
import BoltOutlinedIcon from "@mui/icons-material/BoltOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import SearchBar from "../Components/SearchBar";
import RecipeCard from "../Components/RecipeCard";
import LoadingOverlay from "../Components/LoadingOverlay";
import { ChefHatIcon } from "../Components/BrandLogo";
import { Leaf, LeafSprig } from "../Components/Leaf";
import { searchRecipes, filterByCategory } from "../Services/recipeService";
import HERO_DISH from "../Assests/hero-dish.jpg";
import { COLORS } from "../theme";

const PAGE_SIZE = 8
const SUGGESTIONS = ["Pasta", "Chicken", "Cake", "Soup", "Rice"];

// Category names match the recipe API
const CATEGORIES = [
  { label: "Breakfast", category: "Breakfast" },
  { label: "Seafood", category: "Seafood" },
  { label: "Vegetarian", category: "Vegetarian" },
  { label: "Desserts", category: "Dessert" },
  { label: "Chicken", category: "Chicken" },
  { label: "Pasta", category: "Pasta" },
];

const HIGHLIGHTS = [
  { label: "Quick & easy", icon: <BoltOutlinedIcon /> },
  { label: "Healthy choices", icon: <FavoriteBorderIcon /> },
  { label: "Tasty recipes", icon: <ChefHatIcon size={26} /> },
  { label: "Your favorites", icon: <StarBorderIcon /> },
];

const HomePage = () => {
  // The URL is the source of truth, so the back button and footer category
  // links (/?category=Seafood) work without extra wiring.
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get("q");
  const category = searchParams.get("category");
  const hasSearch = Boolean(q || category);

  const [recipes, setRecipes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!q && !category) return;
    let ignore = false; // ignore stale responses if the search changes quickly

    const load = async () => {
      setIsLoading(true);
      try {
        const results = category
          ? await filterByCategory(category)
          : await searchRecipes(q);
        if (!ignore) setRecipes(results);
      } catch (error) {
        console.error("Search failed:", error);
        if (!ignore) setRecipes([]);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    };
    load();

    return () => {
      ignore = true;
    };
  }, [q, category]);

  const resultRef = useRef(null);
  const totalPages = Math.ceil(recipes.length / PAGE_SIZE);
  const pageParam = parseInt(searchParams.get("page"),10) || 1;
  const currentPage = Math.min(Math.max(pageParam, 1), Math.max(totalPages, 1));
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const visibleRecipes = recipes.slice(startIndex, startIndex + PAGE_SIZE);

   const handlePageChange = (_event, value) => {
    const next = new URLSearchParams(searchParams);
    if (value === 1) next.delete("page");
    else next.set("page", String(value));
    setSearchParams(next);
    resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSearch = (term) => setSearchParams({ q: term });

  const resultsTitle = category ? `${category} recipes` : `Results for “${q}”`;

  return (
    <>
      {isLoading && <LoadingOverlay />}

      {/* Hero */}
      <Box sx={{ position: "relative", overflow: "hidden" }}>
        <Container maxWidth="lg" sx={{ py: { xs: 4, md: 7 } }}>
          <Box
            sx={{
              display: "grid",
              alignItems: "center",
              gap: { xs: 5, md: 4 },
              gridTemplateColumns: { xs: "1fr", md: "1.05fr 1fr" },
            }}
          >
            <Box sx={{ position: "relative", zIndex: 1 }}>
              <Typography
                component="h1"
                sx={{
                  fontWeight: 800,
                  lineHeight: 1.08,
                  letterSpacing: "-0.025em",
                  fontSize: { xs: "2.5rem", sm: "3.25rem", md: "3.75rem" },
                  color: "text.primary",
                }}
              >
                Discover delicious recipes{" "}
                <Box component="span" sx={{ color: "primary.main" }}>
                  for every mood!
                </Box>
              </Typography>
              <Typography sx={{ mt: 2, mb: 3.5, maxWidth: 480, fontSize: "1.15rem", color: "text.secondary" }}>
                Search by dish or ingredient, then save the ones you want to cook again.
              </Typography>

              <Box sx={{ maxWidth: 560 }}>
                <SearchBar key={q ?? ""} initialValue={q ?? ""} onSearch={handleSearch} />
              </Box>

              <Stack direction="row" useFlexGap flexWrap="wrap" spacing={1} sx={{ mt: 2.5 }} aria-label="Search suggestions">
                {SUGGESTIONS.map((s) => (
                  <Chip
                    key={s}
                    label={s}
                    clickable
                    onClick={() => handleSearch(s)}
                    sx={{
                      bgcolor: COLORS.mint,
                      color: "primary.dark",
                      "&:hover": { bgcolor: "#d3e6b5" },
                    }}
                  />
                ))}
              </Stack>

              <Stack
                direction="row"
                useFlexGap
                flexWrap="wrap"
                columnGap={3}
                rowGap={1.5}
                sx={{ mt: 4, color: "primary.dark" }}
              >
                {HIGHLIGHTS.map((h) => (
                  <Stack key={h.label} direction="row" spacing={1} alignItems="center">
                    {h.icon}
                    <Typography sx={{ fontWeight: 500 }}>{h.label}</Typography>
                  </Stack>
                ))}
              </Stack>
            </Box>

            {/* Dish photo in an organic blob */}
            <Box sx={{ position: "relative", mx: "auto", width: "100%", maxWidth: 560 }}>
              <Box
                aria-hidden="true"
                sx={{
                  position: "absolute",
                  inset: { xs: "-4% -4% -8% 6%", md: "-8% -10% -10% 8%" },
                  bgcolor: "#cfe5ad",
                  borderRadius: "58% 42% 50% 50% / 48% 56% 44% 52%",
                }}
              />
              <Box
                component="img"
                src={HERO_DISH}
                alt="A bowl of pasta with tomatoes, basil and parmesan"
                sx={{
                  position: "relative",
                  display: "block",
                  width: "100%",
                  aspectRatio: "1 / 0.92",
                  objectFit: "cover",
                  objectPosition: "45% 50%",
                  borderRadius: "46% 54% 42% 58% / 52% 44% 56% 48%",
                  boxShadow: "0 24px 50px rgba(38,69,35,0.22)",
                }}
              />
              <Leaf size={46} rotate={-25} color="#6ea63a" sx={{ top: -14, left: -10 }} />
              <Leaf size={30} rotate={40} color="#8cc152" sx={{ top: 20, right: -6 }} />
              <LeafSprig size={90} rotate={12} sx={{ bottom: -30, right: -24, display: { xs: "none", sm: "block" } }} />
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Results / browse */}
      <Container maxWidth="xl" sx={{ pt: { xs: 2, md: 3 }, pb: { xs: 6, md: 9 } }}>
        {!hasSearch && (
          <Box>
            <Typography component="h2" sx={{ fontWeight: 700, fontSize: { xs: "1.5rem", md: "1.9rem" }, mb: 2.5, textAlign: "center" }}>
              Browse by category
            </Typography>
            <Box
              sx={{
                display: "grid",
                gap: 2,
                maxWidth: 1000,
                mx: "auto",
                gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(3, 1fr)", md: "repeat(6, 1fr)" },
              }}
            >
              {CATEGORIES.map((c) => (
                <Box
                  key={c.label}
                  component={RouterLink}
                  to={`/?category=${encodeURIComponent(c.category)}`}
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 1,
                    p: 2,
                    borderRadius: 4,
                    bgcolor: COLORS.mint,
                    color: "primary.dark",
                    textDecoration: "none",
                    fontWeight: 600,
                    transition: "background-color .2s ease",
                    "&:hover": { bgcolor: "#d3e6b5" },
                  }}
                >
                  <Box
                    component="img"
                    src={`https://www.themealdb.com/images/category/${c.category}.png`}
                    alt=""
                    loading="lazy"
                    sx={{ width: 64, height: 64, objectFit: "contain" }}
                  />
                  {c.label}
                </Box>
              ))}
            </Box>
          </Box>
        )}

        {hasSearch && recipes.length > 0 && (
          <>
             <Stack
              ref={resultRef}
              direction="row"
              alignItems="center"
              spacing={1.5}
              sx={{ mb: 3, scrollMarginTop: 90 }}
            >
              <Typography component="h2" sx={{ fontWeight: 700, fontSize: { xs: "1.5rem", md: "1.9rem" } }}>
                {resultsTitle}
              </Typography>
              <Chip label={`${recipes.length} found`} size="small" sx={{ bgcolor: COLORS.mint, color: "primary.dark" }} />
            </Stack>
            <Box
              sx={{
                display: "grid",
                gap: { xs: 2, md: 3 },
                gridTemplateColumns: {
                  xs: "repeat(1, 1fr)",
                  sm: "repeat(2, 1fr)",
                  md: "repeat(3, 1fr)",
                  lg: "repeat(4, 1fr)",
                },
              }}
            >
              {visibleRecipes.map((recipe) => (
                <RecipeCard key={recipe.idMeal} recipe={recipe} />
              ))}
            </Box>

            {totalPages > 1 && (
              <Stack alignItems="center" spacing={1.5} sx={{ mt: { xs: 4, md: 6 } }}>
                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={handlePageChange}
                  color="primary"
                  shape="rounded"
                  siblingCount={1}
                  boundaryCount={1}
                  showFirstButton
                  showLastButton
                  sx={{ "& .MuiPagination-ul": { justifyContent: "center" } }}
                />
                <Typography variant="body2" color="text.secondary">
                  Showing {startIndex + 1}–{Math.min(startIndex + PAGE_SIZE, recipes.length)} of {recipes.length}
                </Typography>
              </Stack>
            )}
          </>
        )}

        {hasSearch && !isLoading && recipes.length === 0 && (
          <Box sx={{ textAlign: "center", py: 8, color: "text.secondary" }}>
            <SearchOffIcon sx={{ fontSize: 56, mb: 1 }} />
            <Typography variant="h6" color="text.primary">
              No recipes found
            </Typography>
            <Typography>Try a different search term, like an ingredient or dish name.</Typography>
          </Box>
        )}
      </Container>
    </>
  );
};

export default HomePage;
