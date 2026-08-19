const Recipe = require("../models/Recipe");
const { generateRecipe } = require("../services/geminiService");

// ==========================================
// Generate AI Recipe
// ==========================================

const generateRecipeController = async (req, res) => {
  try {
    const {
      ingredients,
      cuisine,
      dietaryPreference,
      mealType,
    } = req.body;

    if (!ingredients) {
      return res.status(400).json({
        success: false,
        message: "Ingredients are required",
      });
    }

    const recipe = await generateRecipe({
      ingredients,
      cuisine,
      dietaryPreference,
      mealType,
    });

    res.status(200).json({
      success: true,
      recipe,
    });
  } catch (error) {
    console.error("Recipe generation error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to generate recipe",
      error: error.message,
    });
  }
};

// ==========================================
// Save Recipe
// ==========================================

const saveRecipe = async (req, res) => {
  try {
    const {
      title,
      description,
      cuisine,
      dietaryPreference,
      mealType,
      category,
      ingredients,
      instructions,
      prepTime,
      preparationTime,
      cookTime,
      cookingTime,
      servings,
      nutrition,
      cookingTips,
    } = req.body;

    if (!title) {
      return res.status(400).json({
        success: false,
        message: "Recipe title is required",
      });
    }

    const recipe = await Recipe.create({
      user: req.userId,
      title,
      description,
      cuisine,
      dietaryPreference,
      mealType,
      category: category || "Other",
      ingredients,
      instructions,
      preparationTime: preparationTime || prepTime || "",
      cookingTime: cookingTime || cookTime || "",
      servings,
      nutrition,
      cookingTips,
    });

    res.status(201).json({
      success: true,
      message: "Recipe saved successfully",
      recipe,
    });
  } catch (error) {
    console.error("Save recipe error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to save recipe",
      error: error.message,
    });
  }
};

// ==========================================
// Get My Recipes
// ==========================================

const getRecipes = async (req, res) => {
  try {
    const { search, category } = req.query;

    const filter = {
      user: req.userId,
    };

    if (search) {
      filter.title = {
        $regex: search,
        $options: "i",
      };
    }

    if (category) {
      filter.category = category;
    }

    const recipes = await Recipe.find(filter).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: recipes.length,
      recipes,
    });
  } catch (error) {
    console.error("Get recipes error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch recipes",
      error: error.message,
    });
  }
};

// ==========================================
// Get Single Recipe
// ==========================================

const getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findOne({
      _id: req.params.id,
      user: req.userId,
    });

    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: "Recipe not found",
      });
    }

    res.status(200).json({
      success: true,
      recipe,
    });
  } catch (error) {
    console.error("Get recipe error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch recipe",
      error: error.message,
    });
  }
};

// ==========================================
// Update Recipe
// ==========================================

const updateRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findOne({
      _id: req.params.id,
      user: req.userId,
    });

    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: "Recipe not found",
      });
    }

    const allowedFields = [
      "title",
      "description",
      "cuisine",
      "dietaryPreference",
      "mealType",
      "category",
      "ingredients",
      "instructions",
      "preparationTime",
      "cookingTime",
      "servings",
      "nutrition",
      "cookingTips",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        recipe[field] = req.body[field];
      }
    });

    await recipe.save();

    res.status(200).json({
      success: true,
      message: "Recipe updated successfully",
      recipe,
    });
  } catch (error) {
    console.error("Update recipe error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update recipe",
      error: error.message,
    });
  }
};

// ==========================================
// Delete Recipe
// ==========================================

const deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findOneAndDelete({
      _id: req.params.id,
      user: req.userId,
    });

    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: "Recipe not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Recipe deleted successfully",
    });
  } catch (error) {
    console.error("Delete recipe error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete recipe",
      error: error.message,
    });
  }
};

module.exports = {
  generateRecipeController,
  saveRecipe,
  getRecipes,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
};