import { Link } from "react-router-dom";
import {
  Card,
  CardActionArea,
  CardMedia,
  CardContent,
  Chip,
  Box,
  Typography,
} from "@mui/material";

/**
 * @param {{recipe: object}} props
 * Works with both full recipes and the shorter objects returned by category filtering
 * (those only have idMeal, strMeal and strMealThumb).
 */
const RecipeCard = ({ recipe }) => {
  const { strMeal, strMealThumb, idMeal, strCategory, strArea } = recipe;
  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        borderRadius: 4,
        border: 1,
        borderColor: "divider",
        overflow: "hidden",
        bgcolor: "common.white",
        transition: "box-shadow .2s ease, transform .2s ease",
        "&:hover": {
          boxShadow: "0 14px 34px rgba(38,69,35,0.16)",
          transform: "translateY(-3px)",
        },
        "@media (prefers-reduced-motion: reduce)": {
          transition: "none",
          "&:hover": { transform: "none" },
        },
      }}
    >
      <CardActionArea
        component={Link}
        to={`/recipe/${idMeal}`}
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
          justifyContent: "flex-start",
        }}
      >
        <Box sx={{ position: "relative" }}>
          <CardMedia
            component="img"
            image={strMealThumb}
            alt={strMeal}
            loading="lazy"
            sx={{ aspectRatio: "4 / 3", objectFit: "cover" }}
          />
          {strCategory && (
            <Chip
              label={strCategory}
              size="small"
              sx={{
                position: "absolute",
                top: 12,
                left: 12,
                bgcolor: "rgba(255,255,255,0.94)",
                color: "primary.dark",
                fontWeight: 600,
              }}
            />
          )}
        </Box>

        <CardContent sx={{ flexGrow: 1 }}>
          <Typography
            variant="subtitle1"
            component="div"
            sx={{
              fontWeight: 700,
              lineHeight: 1.3,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {strMeal}
          </Typography>
          {strArea && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {strArea} cuisine
            </Typography>
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default RecipeCard;
