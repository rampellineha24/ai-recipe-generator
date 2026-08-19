import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../services/api";

function RecipeDetails() {
  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await API.get(`/recipes/${id}`);

        setRecipe(response.data.recipe);
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Failed to load recipe."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  if (loading) {
    return (
      <div className="container text-center py-5">
        <div className="spinner-border text-primary" />
        <p className="mt-3">Loading recipe...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">
          {error}
        </div>

        <Link
          to="/dashboard"
          className="btn btn-primary"
        >
          Back to Dashboard
        </Link>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="container text-center py-5">
        <h3>Recipe not found.</h3>

        <Link
          to="/dashboard"
          className="btn btn-primary mt-3"
        >
          Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <Link
          to="/dashboard"
          className="btn btn-outline-secondary"
        >
          ← Dashboard
        </Link>

        <Link
          to={`/edit/${recipe._id}`}
          className="btn btn-warning"
        >
          ✏️ Edit Recipe
        </Link>
      </div>

      <div className="card shadow border-0">
        <div className="card-body p-4 p-md-5">

          <h1 className="fw-bold">
            {recipe.title}
          </h1>

          <p className="text-muted">
            {recipe.description}
          </p>

          <div className="d-flex flex-wrap gap-2 mb-4">
            <span className="badge bg-primary">
              {recipe.cuisine || "Other"}
            </span>

            <span className="badge bg-success">
              {recipe.dietaryPreference || "No dietary preference"}
            </span>

            <span className="badge bg-secondary">
              {recipe.mealType || "Meal"}
            </span>

            <span className="badge bg-dark">
              {recipe.category || "Other"}
            </span>
          </div>

          <hr />

          <div className="row text-center mb-4">

            <div className="col-md-4">
              <strong>Preparation</strong>
              <p className="text-muted">
                {recipe.preparationTime || "N/A"}
              </p>
            </div>

            <div className="col-md-4">
              <strong>Cooking</strong>
              <p className="text-muted">
                {recipe.cookingTime || "N/A"}
              </p>
            </div>

            <div className="col-md-4">
              <strong>Servings</strong>
              <p className="text-muted">
                {recipe.servings || "N/A"}
              </p>
            </div>

          </div>

          <h3 className="fw-bold mb-3">
            🥕 Ingredients
          </h3>

          <ul className="list-group mb-5">
            {recipe.ingredients?.map(
              (ingredient, index) => (
                <li
                  className="list-group-item d-flex justify-content-between"
                  key={index}
                >
                  <span>{ingredient.name}</span>

                  <strong>
                    {ingredient.quantity}
                  </strong>
                </li>
              )
            )}
          </ul>

          <h3 className="fw-bold mb-3">
            👨‍🍳 Instructions
          </h3>

          <ol className="list-group list-group-numbered mb-5">
            {recipe.instructions?.map(
              (instruction, index) => (
                <li
                  className="list-group-item"
                  key={index}
                >
                  {instruction}
                </li>
              )
            )}
          </ol>

          {recipe.nutrition && (
            <>
              <h3 className="fw-bold mb-3">
                🥗 Nutrition
              </h3>

              <div className="row mb-5">

                <div className="col-6 col-md-3 mb-3">
                  <div className="border rounded p-3 text-center">
                    <strong>Calories</strong>
                    <div>
                      {recipe.nutrition.calories || "N/A"}
                    </div>
                  </div>
                </div>

                <div className="col-6 col-md-3 mb-3">
                  <div className="border rounded p-3 text-center">
                    <strong>Protein</strong>
                    <div>
                      {recipe.nutrition.protein || "N/A"}
                    </div>
                  </div>
                </div>

                <div className="col-6 col-md-3">
                  <div className="border rounded p-3 text-center">
                    <strong>Carbohydrates</strong>
                    <div>
                      {recipe.nutrition.carbohydrates || "N/A"}
                    </div>
                  </div>
                </div>

                <div className="col-6 col-md-3">
                  <div className="border rounded p-3 text-center">
                    <strong>Fat</strong>
                    <div>
                      {recipe.nutrition.fat || "N/A"}
                    </div>
                  </div>
                </div>

              </div>
            </>
          )}

          {recipe.cookingTips?.length > 0 && (
            <>
              <h3 className="fw-bold mb-3">
                💡 Cooking Tips
              </h3>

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
  );
}

export default RecipeDetails;