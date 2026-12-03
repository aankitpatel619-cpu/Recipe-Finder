import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { getRecipeById } from "../Services/recipeService";
import { AuthContext } from "../Context/AuthContext";
import { addFavorite } from "../Services/favoriteService";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Chip,
  Container,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import LoadingOverlay from "../Components/LoadingOverlay";
import YouTubeIcon from "@mui/icons-material/YouTube";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";



export default function RecipePage() {
  const { recipeId } = useParams();
    const navigate = useNavigate();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  const { user } = useContext(AuthContext);
  const [feedback, setfeedback] = useState({ message: "", type: "" });

  useEffect(() => {
    const fetchRecipeDetails = async () => {
      try {
        setLoading(true);
        const Data = await getRecipeById(recipeId);
        setRecipe(Data);
      } catch (error) {
        console.error("Failed to fetch recipe details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipeDetails();
  }, [recipeId]);

  const handleSaveToFavorites = async () => {
    setfeedback({ message: "", type: "" });
    try {
      const response = await addFavorite(recipe.idMeal);
      setfeedback({
        message: response.message || "saved to favorites!",
        type: "success",
      });
    } catch (err) {
      setfeedback({
        message: err.message || "failed to save favorite.",
        type: "error",
      });
    }
  };

  if (loading) return <LoadingOverlay />;
  if (!recipe)
    return (
      <Container maxWidth="sm" sx={{ py: 8 }}>
        <Alert severity="error">Recipe not found.</Alert>
      </Container>
    );

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (ingredient) {
      ingredients.push({ ingredient, measure });
    } else {
      break;
    }
  }

  const steps = (recipe.strInstructions || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const tags = recipe.strTags ? recipe.strTags.split(",") : [];

  return (
    <Container maxWidth="md" sx={{ pt: { xs: 2, md: 4 }, pb: { xs: 6, md: 9 } }}>
      <Button
        onClick={() => navigate(-1)}
        startIcon={<ArrowBackIcon />}
        sx={{ mb: 2, color: "primary.dark", bgcolor: "#e4f0cf", "&:hover": { bgcolor: "#d3e6b5" } }}
      >
        Back
      </Button>

      {/* 1. Title, chips and centered image */}
      <Stack alignItems="center" spacing={2.5} sx={{ textAlign: "center" }}>
        <Typography
          component="h1"
          sx={{
            fontWeight: 800,
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            fontSize: { xs: "2rem", md: "3rem" },
          }}
        >
          {recipe.strMeal}
        </Typography>

        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          flexWrap="wrap"
          justifyContent="center"
        >
          {recipe.strCategory && <Chip label={recipe.strCategory} color="primary" />}
          {recipe.strArea && (
            <Chip label={recipe.strArea} variant="outlined" color="primary" />
          )}
        </Stack>

        <Box
          component="img"
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          sx={{
            width: "100%",
            maxWidth: 560,
            aspectRatio: "4 / 3",
            objectFit: "cover",
            borderRadius: 5,
            boxShadow: "0 18px 44px rgba(38,69,35,0.2)",
            display: "block",
          }}
        />

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          sx={{ width: "100%", maxWidth: 560 }}
        >
          {user && (
            <Button
              variant="contained"
              size="large"
              startIcon={<FavoriteBorderIcon />}
              onClick={handleSaveToFavorites}
              fullWidth
            >
              Save to favorites
            </Button>
          )}
          {recipe.strYoutube && (
            <Button
              variant="outlined"
              size="large"
              startIcon={<YouTubeIcon />}
              href={recipe.strYoutube}
              target="_blank"
              rel="noopener noreferrer"
              fullWidth
            >
              Watch video
            </Button>
          )}
        </Stack>

        {feedback.message && (
          <Alert
            severity={feedback.type === "error" ? "error" : "success"}
            sx={{ width: "100%", maxWidth: 560 }}
          >
            {feedback.message}
          </Alert>
        )}
      </Stack>

      {/* 2. Ingredients table */}
      <Box sx={{ mt: { xs: 4, md: 6 } }}>
        <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
          Ingredients
        </Typography>
        <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 4, overflow: "hidden" }}>
          <Table aria-label="Ingredients">
            <TableHead>
              <TableRow sx={{ bgcolor: "#e4f0cf" }}>
                <TableCell sx={{ fontWeight: 700, width: 56 }}>#</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Ingredient</TableCell>
                <TableCell sx={{ fontWeight: 700 }} align="right">
                  Quantity
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {ingredients.map((item, index) => (
                <TableRow
                  key={index}
                  hover
                  sx={{ "&:last-child td": { borderBottom: 0 } }}
                >
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Avatar
                        alt={item.ingredient}
                        src={`https://www.themealdb.com/images/ingredients/${encodeURIComponent(
                          item.ingredient
                        )}-Small.png`}
                        sx={{
                          width: 32,
                          height: 32,
                          bgcolor: "action.hover",
                          color: "text.secondary",
                          fontSize: 14,
                        }}
                      >
                        {item.ingredient[0]}
                      </Avatar>
                      <Typography sx={{ fontWeight: 600 }}>{item.ingredient}</Typography>
                    </Stack>
                  </TableCell>
                  <TableCell align="right">{item.measure || "-"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      {/* 3. Instructions */}
      <Box sx={{ mt: { xs: 4, md: 6 } }}>
        <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
          Instructions
        </Typography>
        <Stack spacing={2.5}>
          {steps.map((line, index) => (
            <Stack key={index} direction="row" spacing={2} alignItems="flex-start">
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                  fontSize: 14,
                  fontWeight: 700,
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                  mt: 0.25,
                }}
              >
                {index + 1}
              </Avatar>
              <Typography sx={{ lineHeight: 1.7 }}>{line}</Typography>
            </Stack>
          ))}
        </Stack>
      </Box>
    </Container>
  );
}
