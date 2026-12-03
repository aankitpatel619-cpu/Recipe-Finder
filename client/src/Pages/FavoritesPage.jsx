import React, { useState, useEffect } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  DialogTitle,
  DialogContent,
  Dialog,
  DialogActions,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { DeleteOutlined, EditOutlined } from "@mui/icons-material";
import SearchIcon from "@mui/icons-material/Search";
import {
  getfavorites,
  removeFavorite,
  updateFavoriteNote,
} from "../Services/favoriteService";
import { getRecipeById } from "../Services/recipeService";
import RecipeCard from "../Components/RecipeCard";
import LoadingOverlay from "../Components/LoadingOverlay";

const FavoritesPage = () => {
  const [favoriteRecipes, setfavoriteRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [removingId, setRemovingId] = useState(null);
  const [snack, setSnack] = useState({ open: false, message: "" });

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        setError(null);
        setLoading(true);

        const res = await getfavorites();
        const favoriteObjects = Array.isArray(res)
          ? res
          : (res?.favorites ?? []);
        if (favoriteObjects.length === 0) {
          setfavoriteRecipes([]);
          return;
        }

        const results = await Promise.allSettled(
          favoriteObjects.map((fav) => getRecipeById(fav.recipeId)),
        );

        const combined = results
          .filter((r) => r.status === "fulfilled" && r.value)
          .map((r) => {
            const recipe = r.value.meals ? r.value.meals[0] : r.value;
            const fav = favoriteObjects.find(
              (f) => String(f.recipeId) === String(recipe.idMeal),
            );
            return { ...recipe, notes: fav?.notes ?? "" };
          });

        setfavoriteRecipes(combined);
      } catch (err) {
        console.error(err);
        setError(
          err.message || "An error occurred while fetching your favorites.",
        );
      } finally {
        setLoading(false);
      }
    };
    fetchFavorites();
  }, []);

  const handleRemoveFavorite = async (recipeId) => {
    try {
      setRemovingId(recipeId);
      await removeFavorite(recipeId);
      setfavoriteRecipes((prevRecipes) =>
        prevRecipes.filter((recipe) => recipe.idMeal !== recipeId),
      );
    } catch (err) {
      console.error("Failed to remove favorite:", err);
      setSnack({
        open: true,
        message: err.message || "Could not remove favorite. Please try again.",
      });
    }finally {
      setRemovingId(null);
    }
  };

  const [editingRecipe, setEditingRecipe] = useState(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [saving, setSaving] = useState(false);

  const openEditNotes = (recipe) => {
    setEditingRecipe(recipe);
    setNoteDraft(recipe.notes || "");
  };

  const closeEditNotes = () => {
    if (!saving) setEditingRecipe(null);
  };

  const handleSaveNotes = async () => {
    const notes = noteDraft.trim();
    try {
      setSaving(true);
      await updateFavoriteNote(editingRecipe.idMeal, notes);
      setfavoriteRecipes((prev) =>
        prev.map((r) =>
          r.idMeal === editingRecipe.idMeal ? { ...r, notes } : r,
        ),
      );
      setEditingRecipe(null);
    } catch (err) {
      setSnack({
        open: true,
        message: err.message || "Could not save notes. Please try again.",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingOverlay />;
  if (error) {
    return (
      <Container maxWidth="sm" sx={{ py: 8 }}>
        <Alert
          severity="error"
          action={
            <Button
              color="inherit"
              size="small"
              onClick={() => window.location.reload()}
            >
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      </Container>
    );
  }

  return (
   <Container maxWidth="xl" sx={{ pt: { xs: 3, md: 5 }, pb: { xs: 6, md: 9 } }}>
      {/* Page header */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={1.5}
        sx={{
          mb: { xs: 3, md: 5 },
          alignItems: { xs: "flex-start", sm: "center" },
          justifyContent: "space-between",
        }}
      >
        <Box>
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <FavoriteIcon
              sx={{ color: "primary.main", fontSize: { xs: 30, md: 40 } }}
            />
            <Typography
              component="h1"
              sx={{
                fontWeight: 800,
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
                color: "primary.dark",
                fontSize: { xs: "1.9rem", md: "2.75rem" },
              }}
            >
              My Favorite Recipes
            </Typography>
          </Stack>
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            Your saved dishes, all in one place.
          </Typography>
        </Box>

        {favoriteRecipes.length > 0 && (
          <Chip
            color="primary"
            label={`${favoriteRecipes.length} saved ${
              favoriteRecipes.length === 1 ? "recipe" : "recipes"
            }`}
            sx={{ fontWeight: 600 }}
          />
        )}
      </Stack>

      {favoriteRecipes.length === 0 ? (
        /* Empty state */
        <Box
          sx={{
            textAlign: "center",
            py: { xs: 6, md: 10 },
            px: 2,
            bgcolor: "common.white",
            borderRadius: 5,
            border: 1,
            borderColor: "divider",
          }}
        >
          <Box
            sx={{
              width: 88,
              height: 88,
              mx: "auto",
              mb: 2,
              borderRadius: "50%",
              bgcolor: "#eff5e0",
              color: "primary.main",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <FavoriteBorderIcon sx={{ fontSize: 44 }} />
          </Box>
          <Typography component="h2" variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
            No favorites yet
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            You haven&apos;t saved any favorite recipes yet. Start exploring!
          </Typography>
          <Button
            component={RouterLink}
            to="/"
            variant="contained"
            size="large"
            disableElevation
            startIcon={<SearchIcon />}
            sx={{
              borderRadius: 999,
              px: 4,
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            Find recipes
          </Button>
        </Box>
      ) : (
        /* Responsive grid of cards */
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
          {favoriteRecipes.map((recipe) => (
            <Box
              key={recipe.idMeal}
              sx={{ display: "flex", flexDirection: "column", gap: 1 }}
            >
              <Box sx={{ flexGrow: 1 }}>
                <RecipeCard recipe={recipe} />
              </Box>
              <Box
                sx={{
                  px: 2,
                  py: 1.5,
                  bgcolor: "#eff5e0",
                  borderRadius: 3,
                  border: 1,
                  borderColor: "divider",
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 700,
                    color: "primary.dark",
                  }}
                >
                  My notes
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    mt: 0.5,
                    whiteSpace: "pre-wrap",
                    wordBreak: "break-word",
                    color: recipe.notes ? "text.primary" : "text.secondary",
                    fontStyle: recipe.notes ? "normal" : "italic",
                  }}
                >
                  {recipe.notes || "No notes added yet."}
                </Typography>
              </Box>

              <Stack direction="row" spacing={1}>
                <Button
                  variant="outlined"
                  startIcon={<EditOutlined />}
                  onClick={() => openEditNotes(recipe)}
                  sx={{
                    flex: 1,
                    borderRadius: 999,
                    textTransform: "none",
                    fontWeight: 600,
                    bgcolor: "common.white",
                  }}
                >
                  Edit
                </Button>
                <Button
                  variant="outlined"
                  color="error"
                  startIcon={<DeleteOutlined />}
                  disabled={removingId === recipe.idMeal}
                  onClick={() => handleRemoveFavorite(recipe.idMeal)}
                  sx={{
                    flex: 1,
                    borderRadius: 999,
                    textTransform: "none",
                    fontWeight: 600,
                    bgcolor: "common.white",
                  }}
                >
                  {removingId === recipe.idMeal ? "Removing..." : "Remove"}
                </Button>
              </Stack>
            </Box>
          ))}
        </Box>
      )}

      <Dialog
        open={Boolean(editingRecipe)}
        onClose={closeEditNotes}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle sx={{ fontWeight: 700 }}>
          Edit notes{editingRecipe ? `: ${editingRecipe.strMeal}` : ""}
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            multiline
            minRows={4}
            fullWidth
            margin="dense"
            placeholder="Add your notes, tweaks, or reminders..."
            value={noteDraft}
            onChange={(e) => setNoteDraft(e.target.value)}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button
            onClick={closeEditNotes}
            disabled={saving}
            sx={{ textTransform: "none" }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            disableElevation
            onClick={handleSaveNotes}
            disabled={saving}
            sx={{ textTransform: "none", borderRadius: 999, px: 3 }}
          >
            {saving ? "Saving..." : "Save"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Error toast when removing fails (replaces alert()) */}
      <Snackbar
        open={snack.open}
        autoHideDuration={4000}
        onClose={() => setSnack({ ...snack, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity="error"
          variant="filled"
          onClose={() => setSnack({ ...snack, open: false })}
        >
          {snack.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default FavoritesPage;
