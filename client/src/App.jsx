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

      <nav className="navbar navbar-dark app-navbar">
        <div className="container">

          <Link
            to="/"
            className="navbar-brand"
          >
            🍳 AI Recipe Generator
          </Link>

          <div className="d-flex align-items-center gap-2">

            {token ? (
              <>
                <Link
                  to="/dashboard"
                  className="btn btn-outline-light nav-btn"
                >
                  📚 My Recipes
                </Link>

                <Link
                  to="/generate"
                  className="btn btn-primary nav-btn"
                >
                  ✨ Generate
                </Link>

                <button
                  onClick={handleLogout}
                  className="btn btn-outline-danger nav-btn"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="btn btn-outline-light nav-btn"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="btn btn-primary nav-btn"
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

        {/* HOME */}

        <Route
          path="/"
          element={
            <main className="home-page">

              <div className="home-content">

                <div className="home-icon">
                  🍳
                </div>

                <h1 className="home-title">
                  AI Recipe Generator
                </h1>

                <p className="home-subtitle">
                  Create delicious recipes instantly
                  using your available ingredients and
                  personal preferences.
                </p>

                <p className="text-muted mt-3">
                  Powered by React, Node.js, MongoDB
                  and Google Gemini AI.
                </p>

                <div className="home-buttons">

                  {token ? (
                    <>
                      <Link
                        to="/generate"
                        className="btn btn-primary btn-lg"
                      >
                        ✨ Generate Recipe
                      </Link>

                      <Link
                        to="/dashboard"
                        className="btn btn-outline-primary btn-lg"
                      >
                        📚 My Recipes
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/register"
                        className="btn btn-primary btn-lg"
                      >
                        🚀 Get Started
                      </Link>

                      <Link
                        to="/login"
                        className="btn btn-outline-primary btn-lg"
                      >
                        Login
                      </Link>
                    </>
                  )}

                </div>

              </div>

            </main>
          }
        />


        {/* REGISTER */}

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


        {/* LOGIN */}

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


        {/* GENERATE */}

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


        {/* DASHBOARD */}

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


        {/* RECIPE DETAILS */}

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
        

        {/* UNKNOWN ROUTE */}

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

        <div className="container">

          <div>
            <strong>
              🍳 AI Recipe Generator
            </strong>
          </div>

          <small>
            © 2026 AI Recipe Generator
            {" | "}
            MERN Stack + Gemini AI
          </small>

        </div>

      </footer>

    </BrowserRouter>
  );
}

export default App;