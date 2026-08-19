import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function EditRecipe() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    cuisine: "",
    dietaryPreference: "",
    mealType: "",
    category: "",
    preparationTime: "",
    cookingTime: "",
    servings: 1,
    ingredients: [],
    instructions: [],
    nutrition: {
      calories: "",
      protein: "",
      carbohydrates: "",
      fat: "",
    },
    cookingTips: [],
  });

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await API.get(`/recipes/${id}`);

        const recipe = response.data.recipe;

        setFormData({
          title: recipe.title || "",
          description: recipe.description || "",
          cuisine: recipe.cuisine || "",
          dietaryPreference: recipe.dietaryPreference || "",
          mealType: recipe.mealType || "",
          category: recipe.category || "Other",
          preparationTime: recipe.preparationTime || "",
          cookingTime: recipe.cookingTime || "",
          servings: recipe.servings || 1,
          ingredients: recipe.ingredients || [],
          instructions: recipe.instructions || [],
          nutrition: {
            calories: recipe.nutrition?.calories || "",
            protein: recipe.nutrition?.protein || "",
            carbohydrates: recipe.nutrition?.carbohydrates || "",
            fat: recipe.nutrition?.fat || "",
          },
          cookingTips: recipe.cookingTips || [],
        });
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load recipe."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleNutritionChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      nutrition: {
        ...prev.nutrition,
        [name]: value,
      },
    }));
  };

  const handleIngredientChange = (index, field, value) => {
    setFormData((prev) => {
      const updated = [...prev.ingredients];

      updated[index] = {
        ...updated[index],
        [field]: value,
      };

      return {
        ...prev,
        ingredients: updated,
      };
    });
  };

  const addIngredient = () => {
    setFormData((prev) => ({
      ...prev,
      ingredients: [
        ...prev.ingredients,
        {
          name: "",
          quantity: "",
        },
      ],
    }));
  };

  const removeIngredient = (index) => {
    setFormData((prev) => ({
      ...prev,
      ingredients: prev.ingredients.filter((_, i) => i !== index),
    }));
  };

  const handleInstructionChange = (index, value) => {
    setFormData((prev) => {
      const updated = [...prev.instructions];
      updated[index] = value;

      return {
        ...prev,
        instructions: updated,
      };
    });
  };

  const addInstruction = () => {
    setFormData((prev) => ({
      ...prev,
      instructions: [...prev.instructions, ""],
    }));
  };

  const removeInstruction = (index) => {
    setFormData((prev) => ({
      ...prev,
      instructions: prev.instructions.filter((_, i) => i !== index),
    }));
  };

  const handleTipChange = (index, value) => {
    setFormData((prev) => {
      const updated = [...prev.cookingTips];
      updated[index] = value;

      return {
        ...prev,
        cookingTips: updated,
      };
    });
  };

  const addTip = () => {
    setFormData((prev) => ({
      ...prev,
      cookingTips: [...prev.cookingTips, ""],
    }));
  };

  const removeTip = (index) => {
    setFormData((prev) => ({
      ...prev,
      cookingTips: prev.cookingTips.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");

    try {
      await API.put(`/recipes/${id}`, {
        ...formData,
        servings: Number(formData.servings),
      });

      alert("Recipe updated successfully!");

      navigate(`/recipe/${id}`);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to update recipe."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="container text-center py-5">
        <div className="spinner-border text-primary" />
        <p className="mt-3">Loading recipe...</p>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="fw-bold mb-1">Edit Recipe</h1>
          <p className="text-muted mb-0">
            Update your saved recipe
          </p>
        </div>

        <Link
          to={`/recipe/${id}`}
          className="btn btn-outline-secondary"
        >
          ← Back
        </Link>
      </div>

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* BASIC INFORMATION */}
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body p-4">
            <h4 className="fw-bold mb-4">
              Recipe Information
            </h4>

            <div className="mb-3">
              <label className="form-label fw-semibold">
                Recipe Title
              </label>

              <input
                type="text"
                name="title"
                className="form-control"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">
                Description
              </label>

              <textarea
                name="description"
                className="form-control"
                rows="3"
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">
                  Cuisine
                </label>

                <input
                  type="text"
                  name="cuisine"
                  className="form-control"
                  value={formData.cuisine}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">
                  Dietary Preference
                </label>

                <input
                  type="text"
                  name="dietaryPreference"
                  className="form-control"
                  value={formData.dietaryPreference}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">
                  Meal Type
                </label>

                <select
                  name="mealType"
                  className="form-select"
                  value={formData.mealType}
                  onChange={handleChange}
                >
                  <option value="">Select meal type</option>
                  <option value="Breakfast">Breakfast</option>
                  <option value="Lunch">Lunch</option>
                  <option value="Dinner">Dinner</option>
                  <option value="Snack">Snack</option>
                  <option value="Dessert">Dessert</option>
                </select>
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">
                  Category
                </label>

                <select
                  name="category"
                  className="form-select"
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option value="Breakfast">Breakfast</option>
                  <option value="Lunch">Lunch</option>
                  <option value="Dinner">Dinner</option>
                  <option value="Snack">Snack</option>
                  <option value="Dessert">Dessert</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label fw-semibold">
                  Preparation Time
                </label>

                <input
                  type="text"
                  name="preparationTime"
                  className="form-control"
                  value={formData.preparationTime}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label fw-semibold">
                  Cooking Time
                </label>

                <input
                  type="text"
                  name="cookingTime"
                  className="form-control"
                  value={formData.cookingTime}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label fw-semibold">
                  Servings
                </label>

                <input
                  type="number"
                  min="1"
                  name="servings"
                  className="form-control"
                  value={formData.servings}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>
        </div>

        {/* INGREDIENTS */}
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="fw-bold mb-0">
                🥕 Ingredients
              </h4>

              <button
                type="button"
                className="btn btn-outline-primary"
                onClick={addIngredient}
              >
                + Add Ingredient
              </button>
            </div>

            {formData.ingredients.map((ingredient, index) => (
              <div
                className="row align-items-center mb-3"
                key={index}
              >
                <div className="col-md-6 mb-2">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Ingredient name"
                    value={ingredient.name || ""}
                    onChange={(e) =>
                      handleIngredientChange(
                        index,
                        "name",
                        e.target.value
                      )
                    }
                  />
                </div>

                <div className="col-md-4 mb-2">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Quantity"
                    value={ingredient.quantity || ""}
                    onChange={(e) =>
                      handleIngredientChange(
                        index,
                        "quantity",
                        e.target.value
                      )
                    }
                  />
                </div>

                <div className="col-md-2 mb-2">
                  <button
                    type="button"
                    className="btn btn-outline-danger w-100"
                    onClick={() => removeIngredient(index)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* INSTRUCTIONS */}
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="fw-bold mb-0">
                👩‍🍳 Instructions
              </h4>

              <button
                type="button"
                className="btn btn-outline-primary"
                onClick={addInstruction}
              >
                + Add Step
              </button>
            </div>

            {formData.instructions.map((instruction, index) => (
              <div
                className="input-group mb-3"
                key={index}
              >
                <span className="input-group-text">
                  {index + 1}
                </span>

                <textarea
                  className="form-control"
                  rows="2"
                  value={instruction}
                  onChange={(e) =>
                    handleInstructionChange(
                      index,
                      e.target.value
                    )
                  }
                />

                <button
                  type="button"
                  className="btn btn-outline-danger"
                  onClick={() => removeInstruction(index)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* NUTRITION */}
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body p-4">
            <h4 className="fw-bold mb-4">
              🥗 Nutrition
            </h4>

            <div className="row">
              <div className="col-md-3 mb-3">
                <label className="form-label">
                  Calories
                </label>

                <input
                  type="text"
                  name="calories"
                  className="form-control"
                  value={formData.nutrition.calories}
                  onChange={handleNutritionChange}
                />
              </div>

              <div className="col-md-3 mb-3">
                <label className="form-label">
                  Protein
                </label>

                <input
                  type="text"
                  name="protein"
                  className="form-control"
                  value={formData.nutrition.protein}
                  onChange={handleNutritionChange}
                />
              </div>

              <div className="col-md-3 mb-3">
                <label className="form-label">
                  Carbohydrates
                </label>

                <input
                  type="text"
                  name="carbohydrates"
                  className="form-control"
                  value={formData.nutrition.carbohydrates}
                  onChange={handleNutritionChange}
                />
              </div>

              <div className="col-md-3 mb-3">
                <label className="form-label">
                  Fat
                </label>

                <input
                  type="text"
                  name="fat"
                  className="form-control"
                  value={formData.nutrition.fat}
                  onChange={handleNutritionChange}
                />
              </div>
            </div>
          </div>
        </div>

        {/* COOKING TIPS */}
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="fw-bold mb-0">
                💡 Cooking Tips
              </h4>

              <button
                type="button"
                className="btn btn-outline-primary"
                onClick={addTip}
              >
                + Add Tip
              </button>
            </div>

            {formData.cookingTips.map((tip, index) => (
              <div
                className="input-group mb-3"
                key={index}
              >
                <input
                  type="text"
                  className="form-control"
                  value={tip}
                  placeholder="Cooking tip"
                  onChange={(e) =>
                    handleTipChange(
                      index,
                      e.target.value
                    )
                  }
                />

                <button
                  type="button"
                  className="btn btn-outline-danger"
                  onClick={() => removeTip(index)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* SAVE */}
        <div className="d-flex justify-content-end gap-3 mb-5">
          <Link
            to={`/recipe/${id}`}
            className="btn btn-outline-secondary btn-lg"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="btn btn-primary btn-lg"
            disabled={saving}
          >
            {saving ? "Saving Changes..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditRecipe;