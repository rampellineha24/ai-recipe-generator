const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    cuisine: {
      type: String,
      default: "",
      trim: true,
    },

    dietaryPreference: {
      type: String,
      default: "",
      trim: true,
    },

    mealType: {
      type: String,
      default: "",
      trim: true,
    },

    category: {
      type: String,
      default: "Other",
      trim: true,
    },

    ingredients: [
      {
        name: String,
        quantity: String,
      },
    ],

    instructions: [
      {
        type: String,
      },
    ],

    preparationTime: {
      type: String,
      default: "",
    },

    cookingTime: {
      type: String,
      default: "",
    },

    servings: {
      type: Number,
      default: 1,
    },

    nutrition: {
      calories: {
        type: String,
        default: "",
      },
      protein: {
        type: String,
        default: "",
      },
      carbohydrates: {
        type: String,
        default: "",
      },
      fat: {
        type: String,
        default: "",
      },
    },

    cookingTips: [
      {
        type: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Recipe", recipeSchema);