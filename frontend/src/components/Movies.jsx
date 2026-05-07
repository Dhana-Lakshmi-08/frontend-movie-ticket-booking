import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

// Import movie posters
import leoPoster from "../assets/leo.jpg";
import vikramPoster from "../assets/Vikram.jpg";
import jailerPoster from "../assets/Jailer.jpg";
import masterPoster from "../assets/Master.jpg";
import beastPoster from "../assets/Beast.jpg";
import thunivuPoster from "../assets/Thunivu.jpg";
import varisuPoster from "../assets/Varisu.jpg";
import kanguvaPoster from "../assets/Kanguva.jpg";

// Poster mapping by movie ID to local image files
const posterMapping = {
  1: leoPoster,
  2: vikramPoster,
  3: jailerPoster,
  4: masterPoster,
  5: beastPoster,
  6: thunivuPoster,
  7: varisuPoster,
  8: kanguvaPoster
};

function Movies() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch movies from Django API on component mount
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const response = await axios.get("http://127.0.0.1:8000/api/movies/");
        // Map API response with local poster images
        const moviesWithPosters = response.data.map((movie) => ({
          ...movie,
          poster: posterMapping[movie.id] || posterMapping[1] // Fallback to first poster
        }));
        setMovies(moviesWithPosters);
        setError(null);
      } catch (err) {
        console.error("Error fetching movies:", err);
        setError("Failed to load movies. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  const filteredMovies = movies.filter(movie =>
    movie.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBookNow = (movie) => {
    navigate(`/shows/${movie.id}`, {
      state: {
        movieId: movie.id,
        movieName: movie.name,
        movieGenre: movie.genre,
        movieDuration: movie.duration,
        movieRating: movie.rating,
        moviePoster: movie.poster
      }
    });
  };

  return (
    <div className="min-vh-100 bg-light">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
        <div className="container">
          <a className="navbar-brand fw-bold fs-3" href="#">
            🎬 CineSphere
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <div className="mx-auto" style={{ maxWidth: "400px" }}>
              <input
                type="text"
                className="form-control"
                placeholder="Search movies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="d-flex gap-2">
              <button
                className="btn btn-outline-light"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
              <button
                className="btn btn-primary"
                onClick={() => navigate("/signup")}
              >
                Signup
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Banner */}
      <div className="bg-primary text-white py-5">
        <div className="container text-center">
          <h1 className="display-4 fw-bold mb-3">
            Book Tamil Blockbusters Instantly 🎬
          </h1>
          <p className="lead mb-4">
            Choose seats, pay online, enjoy the show.
          </p>
          <button className="btn btn-light btn-lg fw-bold">
            Browse Movies
          </button>
        </div>
      </div>

      {/* Movies Section */}
      <div className="container py-5">
        <h2 className="text-center mb-5 fw-bold text-dark">
          Now Showing
        </h2>

        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Loading movies...</p>
          </div>
        )}

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        {!loading && !error && filteredMovies.length === 0 && (
          <div className="text-center py-5">
            <p className="text-muted">
              {searchTerm ? "No movies found matching your search." : "No movies available."}
            </p>
          </div>
        )}

        <div className="row g-4">
          {filteredMovies.map((movie) => (
            <div className="col-12 col-sm-6 col-lg-3" key={movie.id}>
              <div className="card h-100 shadow-sm border-0 movie-card">
                <div className="position-relative">
                  <img
                    src={movie.poster}
                    className="card-img-top"
                    alt={`${movie.name} poster`}
                    style={{ height: "300px", objectFit: "cover" }}
                  />
                  <div className="position-absolute top-0 end-0 m-2">
                    <span className="badge bg-warning text-dark fw-bold movie-badge">
                      ⭐ {movie.rating}
                    </span>
                  </div>
                </div>

                <div className="card-body d-flex flex-column">
                  <h5 className="fw-bold mb-2">{movie.name}</h5>

                  <div className="mb-3">
                    <small className="text-muted d-block">
                      <strong>Genre:</strong> {movie.genre}
                    </small>
                    <small className="text-muted d-block">
                      <strong>Duration:</strong> {movie.duration}
                    </small>
                    <small className="text-muted d-block">
                      <strong>Language:</strong> {movie.language}
                    </small>
                  </div>

                  <button
                    className="btn btn-primary mt-auto w-100 fw-bold"
                    onClick={() => handleBookNow(movie)}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3 mt-5">
        <div className="container">
          <p className="mb-0">© 2026 MovieZone Tamil Cinema</p>
        </div>
      </footer>
    </div>
  );
}

export default Movies;