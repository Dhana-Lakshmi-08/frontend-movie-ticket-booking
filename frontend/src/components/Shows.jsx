import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

function Shows() {
  const { id: movieId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const locationMovieName = location.state?.movieName;

  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Sample movie data for fallback
  const movies = [
    { id: "1", name: "Leo", theater: "Galaxy Cinema" },
    { id: "2", name: "Vikram", theater: "Starplex Mall" },
    { id: "3", name: "Jailer", theater: "Grand Cinemas" },
    { id: "4", name: "Master", theater: "CineMax Plaza" },
    { id: "5", name: "Beast", theater: "Royal Theatre" },
    { id: "6", name: "Thunivu", theater: "Metro Cinema" },
    { id: "7", name: "Varisu", theater: "PVR Cinema" },
    { id: "8", name: "Kanguva", theater: "INOX Cinemas" },
  ];

  const selectedMovie =
    movies.find((movie) => movie.id === String(movieId)) ||
    { name: locationMovieName || "Selected Movie", theater: "Galaxy Cinema" };

  // Fetch shows from API
  useEffect(() => {
    const fetchShows = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `http://127.0.0.1:8000/api/shows/${movieId}/`
        );
        setShows(response.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching shows:", err);
        // Fallback to demo data if API fails
        setShows([
          {
            id: 1,
            theater: "Galaxy Cinema",
            screen: "Screen 1",
            time: "10:00 AM",
            movie: movieId,
          },
          {
            id: 2,
            theater: "Galaxy Cinema",
            screen: "Screen 2",
            time: "2:00 PM",
            movie: movieId,
          },
          {
            id: 3,
            theater: "Galaxy Cinema",
            screen: "Screen 3",
            time: "6:00 PM",
            movie: movieId,
          },
          {
            id: 4,
            theater: "Galaxy Cinema",
            screen: "Screen 4",
            time: "9:30 PM",
            movie: movieId,
          },
        ]);
        setError(null);
      } finally {
        setLoading(false);
      }
    };

    if (movieId) {
      fetchShows();
    }
  }, [movieId]);

  const handleSelect = (showId, show) => {
    const showTime = show.time || "7:00 PM";
    const formattedTime = typeof showTime === "string" && showTime.includes("T") 
      ? new Date(showTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      : showTime;

    navigate(`/seats/${showId}`, {
      state: {
        showId: showId,
        movieId: movieId,
        movieName: selectedMovie.name,
        theater: show.screen?.theatre?.name || selectedMovie.theater,
        screen: show.screen?.name || "Screen 1",
        time: formattedTime,
        date: "2026-04-11"
      }
    });
  };

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading shows...</p>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h2 className="text-center fw-bold text-success mb-4">
        🎭 Available Shows
      </h2>

      <div className="mb-4 text-center">
        <p className="mb-1">
          <strong>Theater:</strong> {selectedMovie.theater}
        </p>
        <p className="mb-0">
          <strong>Movie:</strong> {selectedMovie.name}
        </p>
      </div>

      {shows.length === 0 ? (
        <div className="text-center py-5">
          <p className="text-muted">No shows available for this movie.</p>
        </div>
      ) : (
        <div className="row">
          {shows.map((show) => (
            <div className="col-md-3 mb-4" key={show.id}>
              <div className="card text-center shadow h-100">
                <div className="card-body d-flex flex-column justify-content-between">
                  <div>
                    <h5 className="fw-bold mb-3">{selectedMovie.name}</h5>
                    <p className="mb-1">
                      <strong>Theater:</strong> {show.screen?.theatre?.name || selectedMovie.theater}
                    </p>
                    <p className="mb-1">
                      <strong>Timing:</strong> {new Date(show.time).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) || "TBA"}
                    </p>
                    <p className="mb-1">
                      <strong>Screen:</strong> {show.screen?.name || "TBA"}
                    </p>
                  </div>

                  <button
                    className="btn btn-success mt-3 w-100"
                    onClick={() => handleSelect(show.id, show)}
                  >
                    Select Seats
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Shows;