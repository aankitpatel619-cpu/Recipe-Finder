const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const User = require("../Models/User.js");
const asyncHandler = require("express-async-handler");
const router = express.Router();

const getFavorites = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).select("+favorites");
  if (user) {
    res.status(200).json(user.favorites || []);
  } else {
    res.status(404);
    throw new Error("User not found");
  }
});

const addFavorite = asyncHandler(async (req, res) => {
  try {
    const  recipeId  = String(req.body.recipeId);
    const notes = req.body.notes || "";
    const user = await User.findById(req.user.id).select("+favorites");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const isAlreadyFavorite = user.favorites.some(
      (favorite) => favorite.recipeId === recipeId,
    );
    if (isAlreadyFavorite) {
      return res
        .status(400)
        .json({ message: "Recipe is already in favorites" });
    }
    user.favorites.push({ recipeId,notes });
     await user.save();

    res.status(201).json({
      message: 'Recipe added to favorites successfully',
      favorites: user.favorites, // Return the updated list
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});

const EditFavorite = asyncHandler(async(req,res) =>{
  try{
    const {recipeId} = req.params;
    const {notes} = req.body;
    if(notes === undefined){
      return res.status(400).json({message:'notes field is required'});
    }
    const updatedUser = await  User.findOneAndUpdate(
      {_id:req.user.id,'favorites.recipeId':recipeId},
      {$set:{'favorites.$.notes':notes}},
      {returnDocument:"after"}
    ).select("+favorites")
    if(!updatedUser){
      return res.status(404).json({ message: 'Favorite recipe not found for this user.'})
    }
     res.status(200).json({
      message: 'Notes updated successfully',
      favorites: updatedUser.favorites,
    });
  }catch(error){
     console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
})

const removeFavorite = asyncHandler(async (req, res) => {
  const { recipeId } = req.params;
  const updatedUser = await User.findByIdAndUpdate(
    req.user._id,
    {
      $pull: { favorites: {recipeId} },
    },
    {
      returnDocument:"after"
    }
  ).select("+favorites")
  if (updatedUser) {
    res.status(200).json({
      message: "Recipe removed from favorites successfully",
      favorites: updatedUser.favorites,
    });
  } else {
    res.status(404);
    throw new Error("User not found");
  }
});

router
  .route("/")
  .get(protect, getFavorites) // GET /api/favorites
  .post(protect, addFavorite); // POST /api/favorites

router
  .route("/:recipeId")
  .delete(protect, removeFavorite) // DELETE /api/favorites/some_recipe_id
  .put(protect,EditFavorite); //EDIT /api/favorites/

module.exports = router;
