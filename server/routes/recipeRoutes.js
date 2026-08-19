const express = require("express");

const {
  generateRecipeController,
  saveRecipe,
  getRecipes,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
} = require("../controllers/recipeController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Generate recipe using Gemini
router.post("/generate", generateRecipeController);

// Protected recipe routes
router.post("/", protect, saveRecipe);

router.get("/", protect, getRecipes);

router.get("/:id", protect, getRecipeById);

router.put("/:id", protect, updateRecipe);

router.delete("/:id", protect, deleteRecipe);

module.exports = router;