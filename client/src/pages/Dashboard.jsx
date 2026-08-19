import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Dashboard() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchRecipes = async () => {
    try {
      setLoading(true);

      const response = await API.get("/recipes");

      setRecipes(response.data.recipes || []);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to load recipes."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this recipe?"
    );

    if (!confirmed) return;

    try {
      await API.delete(`/recipes/${id}`);

      setRecipes(
        recipes.filter((recipe) => recipe._id !== id)
      );
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Failed to delete recipe."
      );
    }
  };

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch =
      recipe.title
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      recipe.cuisine
        ?.toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      recipe.category === category;

    return matchesSearch && matchesCategory;
  });

  const categories = [
    "All",
    ...new Set(
      recipes
        .map((recipe) => recipe.category)
        .filter(Boolean)
    ),
  ];

  return (
    <div className="container py-5">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="fw-bold">
            📚 My Recipe Dashboard
          </h1>

          <p className="text-muted">
            Manage all your saved AI recipes.
          </p>
        </div>

        <Link
          to="/generate"
          className="btn btn-primary"
        >
          ✨ Generate Recipe
        </Link>
      </div>

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">

          <div className="row">

            <div className="col-md-8 mb-3 mb-md-0">
              <input
                type="text"
                className="form-control"
                placeholder="🔍 Search recipes..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />
            </div>

            <div className="col-md-4">
              <select
                className="form-select"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value)
                }
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

          </div>

        </div>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div
            className="spinner-border text-primary"
            role="status"
          ></div>

          <p className="mt-3 text-muted">
            Loading your recipes...
          </p>
        </div>
      ) : filteredRecipes.length === 0 ? (
        <div className="text-center py-5">

          <h3>No recipes found 🍽️</h3>

          <p className="text-muted">
            Generate and save your first recipe.
          </p>

          <Link
            to="/generate"
            className="btn btn-primary"
          >
            Generate Recipe
          </Link>

        </div>
      ) : (
        <div className="row">

          {filteredRecipes.map((recipe) => (
            <div
              className="col-md-6 col-lg-4 mb-4"
              key={recipe._id}
            >

              <div className="card h-100 shadow-sm border-0">

                <div className="card-body d-flex flex-column">

                  <div className="d-flex justify-content-between align-items-start">
                    <h4 className="fw-bold">
                      {recipe.title}
                    </h4>

                    <span className="badge bg-primary">
                      {recipe.category || "Other"}
                    </span>
                  </div>

                  <p className="text-muted mt-2">
                    {recipe.description}
                  </p>

                  <div className="small text-muted mb-3">
                    <div>
                      🍴 Cuisine: {recipe.cuisine || "N/A"}
                    </div>

                    <div>
                      🥗 Diet:{" "}
                      {recipe.dietaryPreference || "None"}
                    </div>

                    <div>
                      🍽️ Meal: {recipe.mealType || "N/A"}
                    </div>
                  </div>

                  <div className="mt-auto d-flex gap-2">

                    <Link
                      to={`/recipe/${recipe._id}`}
                      className="btn btn-outline-primary flex-grow-1"
                    >
                      View
                    </Link>

                    <Link
                      to={`/edit/${recipe._id}`}
                      className="btn btn-outline-warning"
                    >
                      Edit
                    </Link>

                    <button
                      className="btn btn-outline-danger"
                      onClick={() =>
                        handleDelete(recipe._id)
                      }
                    >
                      Delete
                    </button>

                  </div>

                </div>

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Dashboard;