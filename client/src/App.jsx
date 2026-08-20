import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
} from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import GenerateRecipe from "./pages/GenerateRecipe";
import Dashboard from "./pages/Dashboard";
import RecipeDetails from "./pages/RecipeDetails";
import EditRecipe from "./pages/EditRecipe";

import "./App.css";

function App() {
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "/login";
  };

  return (
    <BrowserRouter>
      {/* ================= NAVBAR ================= */}

      <nav className="navbar navbar-expand-lg app-navbar">
        <div className="container">
          <Link to="/" className="navbar-brand app-brand">
            <span className="brand-icon">🍳</span>
            <span>AI Recipe Generator</span>
          </Link>

          <div className="d-flex align-items-center gap-2 nav-actions">
            {token ? (
              <>
                <Link
                  to="/dashboard"
                  className="btn nav-my-recipes"
                >
                  📚 My Recipes
                </Link>

                <Link
                  to="/generate"
                  className="btn nav-generate"
                >
                  ✨ Generate
                </Link>

                <button
                  onClick={handleLogout}
                  className="btn nav-logout"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="btn nav-login"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="btn nav-register"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* ================= ROUTES ================= */}

      <Routes>
        {/* ================= HOME ================= */}

        <Route
          path="/"
          element={
            <main className="landing-page">

              {/* HERO SECTION */}

              <section className="hero-section">
                <div className="container hero-container">

                  {/* LEFT SIDE */}

                  <div className="hero-content">
                    <div className="hero-badge">
                      ✨ Powered by Google Gemini AI
                    </div>

                    <h1 className="hero-title">
                      Turn Your Ingredients Into
                      <span> Amazing Recipes.</span>
                    </h1>

                    <p className="hero-subtitle">
                      Tell us what ingredients you have, choose your
                      preferences, and let AI create a complete
                      personalized recipe for you in seconds.
                    </p>

                    <div className="hero-buttons">
                      {token ? (
                        <>
                          <Link
                            to="/generate"
                            className="btn hero-primary"
                          >
                            ✨ Generate Recipe
                          </Link>

                          <Link
                            to="/dashboard"
                            className="btn hero-secondary"
                          >
                            📚 My Recipes
                          </Link>
                        </>
                      ) : (
                        <>
                          <Link
                            to="/register"
                            className="btn hero-primary"
                          >
                            🚀 Get Started
                          </Link>

                          <Link
                            to="/login"
                            className="btn hero-secondary"
                          >
                            Login
                          </Link>
                        </>
                      )}
                    </div>

                    <div className="hero-stats">
                      <div>
                        <strong>⚡ Fast</strong>
                        <span>Instant recipes</span>
                      </div>

                      <div>
                        <strong>🤖 AI Powered</strong>
                        <span>Gemini AI</span>
                      </div>

                      <div>
                        <strong>🥗 Smart</strong>
                        <span>Nutrition details</span>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT SIDE */}

                  <div className="hero-visual">

                    <div className="floating-food food-one">
                      🥑
                    </div>

                    <div className="floating-food food-two">
                      🥕
                    </div>

                    <div className="floating-food food-three">
                      🌶️
                    </div>

                    <div className="recipe-preview-card">

                      <div className="preview-top">
                        <span className="ai-status">
                          🤖 AI Generated
                        </span>

                        <span className="preview-live">
                          ● LIVE
                        </span>
                      </div>

                      <div className="preview-food">
                        🍛
                      </div>

                      <h3>
                        Spicy Indian Chicken Curry
                      </h3>

                      <p>
                        A delicious protein-packed dinner
                        created from your ingredients.
                      </p>

                      <div className="preview-tags">
                        <span>🔥 High Protein</span>
                        <span>🇮🇳 Indian</span>
                      </div>

                      <div className="preview-info">
                        <div>
                          ⏱️
                          <span>40 mins</span>
                        </div>

                        <div>
                          👨‍👩‍👧‍👦
                          <span>2 servings</span>
                        </div>
                      </div>

                    </div>
                  </div>

                </div>
              </section>


              {/* FEATURES */}

              <section className="features-section">
                <div className="container">

                  <div className="section-heading">
                    <span className="section-label">
                      WHY AI RECIPE GENERATOR?
                    </span>

                    <h2>
                      Cooking Made
                      <span> Smarter.</span>
                    </h2>

                    <p>
                      Everything you need to turn simple ingredients
                      into delicious personalized recipes.
                    </p>
                  </div>

                  <div className="row g-4">

                    <div className="col-md-4">
                      <div className="feature-card">
                        <div className="feature-icon">
                          🤖
                        </div>

                        <h4>
                          AI Powered
                        </h4>

                        <p>
                          Generate personalized recipes using
                          Google Gemini AI.
                        </p>
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="feature-card">
                        <div className="feature-icon">
                          ⚡
                        </div>

                        <h4>
                          Fast Generation
                        </h4>

                        <p>
                          Get complete recipes with instructions
                          in just a few seconds.
                        </p>
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="feature-card">
                        <div className="feature-icon">
                          🥗
                        </div>

                        <h4>
                          Smart Nutrition
                        </h4>

                        <p>
                          View nutrition, preparation time,
                          servings and cooking tips.
                        </p>
                      </div>
                    </div>

                  </div>

                </div>
              </section>


              {/* HOW IT WORKS */}

              <section className="how-section">
                <div className="container">

                  <div className="section-heading">
                    <span className="section-label">
                      SIMPLE PROCESS
                    </span>

                    <h2>
                      How It
                      <span> Works.</span>
                    </h2>
                  </div>

                  <div className="steps-grid">

                    <div className="step-card">
                      <div className="step-number">
                        1
                      </div>

                      <div className="step-icon">
                        🥕
                      </div>

                      <h4>
                        Add Ingredients
                      </h4>

                      <p>
                        Enter the ingredients you already
                        have at home.
                      </p>
                    </div>

                    <div className="step-card">
                      <div className="step-number">
                        2
                      </div>

                      <div className="step-icon">
                        ⚙️
                      </div>

                      <h4>
                        Choose Preferences
                      </h4>

                      <p>
                        Select cuisine, dietary preference
                        and meal type.
                      </p>
                    </div>

                    <div className="step-card">
                      <div className="step-number">
                        3
                      </div>

                      <div className="step-icon">
                        🤖
                      </div>

                      <h4>
                        AI Creates Recipe
                      </h4>

                      <p>
                        Gemini AI generates a complete
                        personalized recipe.
                      </p>
                    </div>

                    <div className="step-card">
                      <div className="step-number">
                        4
                      </div>

                      <div className="step-icon">
                        🍽️
                      </div>

                      <h4>
                        Cook & Enjoy
                      </h4>

                      <p>
                        Save your recipe and start
                        cooking something delicious.
                      </p>
                    </div>

                  </div>

                </div>
              </section>


              {/* CTA */}

              <section className="cta-section">
                <div className="container">

                  <div className="cta-box">

                    <div className="cta-text">
                      <span className="cta-small">
                        READY TO COOK?
                      </span>

                      <h2>
                        Your Next Delicious Recipe
                        Is One Click Away.
                      </h2>

                      <p>
                        Turn the ingredients in your kitchen
                        into something amazing today.
                      </p>
                    </div>

                    <div className="cta-action">
                      {token ? (
                        <Link
                          to="/generate"
                          className="btn cta-button"
                        >
                          ✨ Generate Recipe
                        </Link>
                      ) : (
                        <Link
                          to="/register"
                          className="btn cta-button"
                        >
                          🚀 Get Started
                        </Link>
                      )}
                    </div>

                    <div className="cta-emoji">
                      🍳
                    </div>

                  </div>

                </div>
              </section>

            </main>
          }
        />


        {/* ================= REGISTER ================= */}

        <Route
          path="/register"
          element={
            token ? (
              <Navigate
                to="/dashboard"
                replace
              />
            ) : (
              <Register />
            )
          }
        />


        {/* ================= LOGIN ================= */}

        <Route
          path="/login"
          element={
            token ? (
              <Navigate
                to="/dashboard"
                replace
              />
            ) : (
              <Login />
            )
          }
        />


        {/* ================= GENERATE ================= */}

        <Route
          path="/generate"
          element={
            token ? (
              <GenerateRecipe />
            ) : (
              <Navigate
                to="/login"
                replace
              />
            )
          }
        />


        {/* ================= DASHBOARD ================= */}

        <Route
          path="/dashboard"
          element={
            token ? (
              <Dashboard />
            ) : (
              <Navigate
                to="/login"
                replace
              />
            )
          }
        />


        {/* ================= RECIPE DETAILS ================= */}

        <Route
          path="/recipe/:id"
          element={
            token ? (
              <RecipeDetails />
            ) : (
              <Navigate
                to="/login"
                replace
              />
            )
          }
        />


        {/* ================= EDIT RECIPE ================= */}

        <Route
          path="/edit/:id"
          element={
            token ? (
              <EditRecipe />
            ) : (
              <Navigate
                to="/login"
                replace
              />
            )
          }
        />


        {/* ================= UNKNOWN ROUTE ================= */}

        <Route
          path="*"
          element={
            <Navigate
              to="/"
              replace
            />
          }
        />

      </Routes>


      {/* ================= FOOTER ================= */}

      <footer className="app-footer">
        <div className="container footer-content">

          <div>
            <strong>
              🍳 AI Recipe Generator
            </strong>
          </div>

          <small>
            © 2026 AI Recipe Generator
            {" | "}
            MERN Stack + Google Gemini AI
          </small>

        </div>
      </footer>

    </BrowserRouter>
  );
}

export default App;