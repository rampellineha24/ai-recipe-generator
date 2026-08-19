import { useState } from "react";
import API from "../services/api";

function GenerateRecipe() {
  const [formData, setFormData] = useState({
    ingredients: "",
    cuisine: "Indian",
    dietaryPreference: "None",
    mealType: "Dinner",
  });

  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleGenerate = async (e) => {
    e.preventDefault();

    if (!formData.ingredients.trim()) {
      setError("Please enter at least one ingredient.");
      return;
    }

    setError("");
    setRecipe(null);
    setSaved(false);
    setLoading(true);

    try {
      const response = await API.post(
        "/recipes/generate",
        formData
      );

      setRecipe(response.data.recipe);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to generate recipe. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!recipe) return;

    setSaving(true);
    setError("");

    try {
      await API.post("/recipes", {
        ...recipe,
        cuisine: formData.cuisine,
        dietaryPreference: formData.dietaryPreference,
        mealType: formData.mealType,
        category: formData.mealType,
      });

      setSaved(true);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to save recipe."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold">
          🤖 AI Recipe Generator
        </h1>

        <p className="text-muted">
          Tell us what you have and let AI create a delicious recipe.
        </p>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow border-0">
            <div className="card-body p-4">
              {error && (
                <div className="alert alert-danger">
                  {error}
                </div>
              )}

              <form onSubmit={handleGenerate}>
                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Available Ingredients
                  </label>

                  <textarea
                    name="ingredients"
                    className="form-control"
                    rows="4"
                    placeholder="Example: chicken, onion, tomato, garlic"
                    value={formData.ingredients}
                    onChange={handleChange}
                  />

                  <small className="text-muted">
                    Separate ingredients using commas.
                  </small>
                </div>

                <div className="row">
                  <div className="col-md-4 mb-3">
                    <label className="form-label fw-semibold">
                      Cuisine
                    </label>

                    <select
                      name="cuisine"
                      className="form-select"
                      value={formData.cuisine}
                      onChange={handleChange}
                    >
                      <option>Indian</option>
                      <option>Italian</option>
                      <option>Chinese</option>
                      <option>Mexican</option>
                      <option>American</option>
                      <option>Korean</option>
                      <option>Japanese</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="col-md-4 mb-3">
                    <label className="form-label fw-semibold">
                      Dietary Preference
                    </label>

                    <select
                      name="dietaryPreference"
                      className="form-select"
                      value={formData.dietaryPreference}
                      onChange={handleChange}
                    >
                      <option>None</option>
                      <option>Vegetarian</option>
                      <option>Vegan</option>
                      <option>High-Protein</option>
                      <option>Low-Carb</option>
                      <option>Gluten-Free</option>
                    </select>
                  </div>

                  <div className="col-md-4 mb-3">
                    <label className="form-label fw-semibold">
                      Meal Type
                    </label>

                    <select
                      name="mealType"
                      className="form-select"
                      value={formData.mealType}
                      onChange={handleChange}
                    >
                      <option>Breakfast</option>
                      <option>Lunch</option>
                      <option>Dinner</option>
                      <option>Snack</option>
                      <option>Dessert</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-lg w-100 mt-3"
                  disabled={loading}
                >
                  {loading
                    ? "🤖 Generating Recipe..."
                    : "✨ Generate Recipe"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {recipe && (
        <div className="row justify-content-center mt-5">
          <div className="col-lg-9">
            <div className="card shadow border-0">
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <h2 className="fw-bold">
                      {recipe.title}
                    </h2>

                    <p className="text-muted">
                      {recipe.description}
                    </p>
                  </div>

                  <button
                    className={`btn ${
                      saved
                        ? "btn-success"
                        : "btn-outline-primary"
                    }`}
                    onClick={handleSave}
                    disabled={saving || saved}
                  >
                    {saved
                      ? "✓ Saved"
                      : saving
                      ? "Saving..."
                      : "♡ Save Recipe"}
                  </button>
                </div>

                <hr />

                <div className="row text-center mb-4">
                  <div className="col-md-4">
                    <strong>Preparation</strong>
                    <p className="text-muted">
                      {recipe.prepTime ||
                        recipe.preparationTime ||
                        "N/A"}
                    </p>
                  </div>

                  <div className="col-md-4">
                    <strong>Cooking</strong>
                    <p className="text-muted">
                      {recipe.cookTime ||
                        recipe.cookingTime ||
                        "N/A"}
                    </p>
                  </div>

                  <div className="col-md-4">
                    <strong>Servings</strong>
                    <p className="text-muted">
                      {recipe.servings || "N/A"}
                    </p>
                  </div>
                </div>

                <h4 className="fw-bold mb-3">
                  🥕 Ingredients
                </h4>

                <ul className="list-group mb-4">
                  {recipe.ingredients?.map(
                    (ingredient, index) => (
                      <li
                        key={index}
                        className="list-group-item d-flex justify-content-between"
                      >
                        <span>{ingredient.name}</span>
                        <strong>
                          {ingredient.quantity}
                        </strong>
                      </li>
                    )
                  )}
                </ul>

                <h4 className="fw-bold mb-3">
                  👨‍🍳 Cooking Instructions
                </h4>

                <ol className="list-group list-group-numbered mb-4">
                  {recipe.instructions?.map(
                    (instruction, index) => (
                      <li
                        key={index}
                        className="list-group-item"
                      >
                        {instruction}
                      </li>
                    )
                  )}
                </ol>

                {recipe.nutrition && (
                  <>
                    <h4 className="fw-bold mb-3">
                      🥗 Estimated Nutrition
                    </h4>

                    <div className="row text-center mb-4">
                      <div className="col-6 col-md-3">
                        <div className="border rounded p-3">
                          <strong>Calories</strong>
                          <div>
                            {recipe.nutrition.calories ||
                              "N/A"}
                          </div>
                        </div>
                      </div>

                      <div className="col-6 col-md-3">
                        <div className="border rounded p-3">
                          <strong>Protein</strong>
                          <div>
                            {recipe.nutrition.protein ||
                              "N/A"}
                          </div>
                        </div>
                      </div>

                      <div className="col-6 col-md-3 mt-3 mt-md-0">
                        <div className="border rounded p-3">
                          <strong>Carbs</strong>
                          <div>
                            {recipe.nutrition.carbohydrates ||
                              "N/A"}
                          </div>
                        </div>
                      </div>

                      <div className="col-6 col-md-3 mt-3 mt-md-0">
                        <div className="border rounded p-3">
                          <strong>Fat</strong>
                          <div>
                            {recipe.nutrition.fat ||
                              "N/A"}
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {recipe.cookingTips?.length > 0 && (
                  <>
                    <h4 className="fw-bold mb-3">
                      💡 Cooking Tips
                    </h4>

                    <ul>
                      {recipe.cookingTips.map(
                        (tip, index) => (
                          <li key={index} className="mb-2">
                            {tip}
                          </li>
                        )
                      )}
                    </ul>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default GenerateRecipe;