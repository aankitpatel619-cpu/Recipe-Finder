import axios from 'axios';

const API_URL = import.meta.env.VITE_RECIPE_API_URL;
const recipeApi = axios.create({baseURL:API_URL,});

/**
 * Searches for recipes based on a query string.
 * @param {string} query - The search query.
 * @returns {Promise<Array>} A promise resolving to an array of recipe objects.
 */

export const searchRecipes = async (query) => {
  try {
    const response = await recipeApi.get("/search.php", { params: { s: query } });
    return response.data.meals || [];
  } catch (error) {
    console.error('Error searching recipes:', error);
    return [];
  }
}

/**
 * Lists recipes in a category (e.g. "Seafood", "Dessert").
 * Results only contain idMeal, strMeal and strMealThumb.
 * @param {string} category
 * @returns {Promise<Array>}
 */
export const filterByCategory = async (category) => {
  try {
    const response = await recipeApi.get("/filter.php", { params: { c: category } });
    return response.data.meals || [];
  } catch (error) {
    console.error("Error loading category:", error);
    return [];
  }
};

/**
 * Fetches a recipe by its ID.
 * @param {string} id - The recipe ID.
 * @returns {Promise<object>|null} A promise resolving to the recipe object or null if not found. 
 */

export const getRecipeById = async (id) => {
  try {
    const response = await recipeApi.get(`/lookup.php?i=${id}`);
    return response.data.meals ? response.data.meals[0] : null;
  } catch (error) {
    console.error('Failed to fetch recipe by ID:', error);
    return null;
  }
}