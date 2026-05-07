import React, { useState, useEffect } from 'react';
import { FiEdit, FiTrash2, FiPlus } from 'react-icons/fi';
import axios from 'axios';
import AdminSidebar from '../components/AdminSidebar';
import '../styles/admin.css';

const AdminMovies = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    genre: '',
    duration: '',
    language: '',
    rating: '',
    image: '',
    description: ''
  });

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/api/movies/');
      setMovies(response.data);
    } catch (error) {
      console.error('Error fetching movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (movie = null) => {
    if (movie) {
      setEditingMovie(movie);
      setFormData(movie);
    } else {
      setEditingMovie(null);
      setFormData({
        title: '',
        genre: '',
        duration: '',
        language: '',
        rating: '',
        image: '',
        description: ''
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingMovie(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingMovie) {
        // Update movie
        await axios.put(`http://127.0.0.1:8000/api/movies/${editingMovie.id}/`, formData);
        alert('Movie updated successfully');
      } else {
        // Create new movie
        await axios.post('http://127.0.0.1:8000/api/movies/', formData);
        alert('Movie added successfully');
      }
      fetchMovies();
      handleCloseModal();
    } catch (error) {
      console.error('Error saving movie:', error);
      alert('Error saving movie: ' + error.response?.data?.message || error.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this movie?')) {
      try {
        await axios.delete(`http://127.0.0.1:8000/api/movies/${id}/`);
        alert('Movie deleted successfully');
        fetchMovies();
      } catch (error) {
        console.error('Error deleting movie:', error);
        alert('Error deleting movie');
      }
    }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <main className="admin-main">
        <div className="admin-header">
          <h1>Manage Movies</h1>
          <button className="btn btn-primary" onClick={() => handleOpenModal()}>
            <FiPlus size={20} /> Add Movie
          </button>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <div className="movies-grid">
            {movies.map((movie) => (
              <div key={movie.id} className="movie-card">
                {movie.image && (
                  <div className="movie-poster">
                    <img src={movie.image} alt={movie.title} />
                  </div>
                )}
                <div className="movie-info">
                  <h5 className="movie-title">{movie.title}</h5>
                  <p className="movie-meta">
                    <span className="badge bg-info me-2">{movie.genre}</span>
                    <span className="badge bg-warning">{movie.language}</span>
                  </p>
                  <p className="movie-details">
                    <small>Duration: {movie.duration} mins</small>
                    <br />
                    <small>Rating: ⭐ {movie.rating}</small>
                  </p>
                  <div className="movie-actions">
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => handleOpenModal(movie)}
                    >
                      <FiEdit size={16} /> Edit
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDelete(movie.id)}
                    >
                      <FiTrash2 size={16} /> Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Movie Form Modal */}
        {showModal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <h2>{editingMovie ? 'Edit Movie' : 'Add New Movie'}</h2>
                <button className="btn-close" onClick={handleCloseModal} />
              </div>

              <form onSubmit={handleSubmit} className="modal-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Title *</label>
                    <input
                      type="text"
                      className="form-control"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Genre</label>
                    <input
                      type="text"
                      className="form-control"
                      name="genre"
                      value={formData.genre}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Duration (mins)</label>
                    <input
                      type="number"
                      className="form-control"
                      name="duration"
                      value={formData.duration}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Language</label>
                    <input
                      type="text"
                      className="form-control"
                      name="language"
                      value={formData.language}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Rating</label>
                    <input
                      type="number"
                      className="form-control"
                      name="rating"
                      step="0.1"
                      min="0"
                      max="10"
                      value={formData.rating}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Poster URL</label>
                    <input
                      type="url"
                      className="form-control"
                      name="image"
                      value={formData.image}
                      onChange={handleInputChange}
                      placeholder="https://..."
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    className="form-control"
                    name="description"
                    rows="4"
                    value={formData.description}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {editingMovie ? 'Update Movie' : 'Add Movie'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminMovies;
