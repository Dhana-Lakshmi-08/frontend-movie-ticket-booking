import React, { useState, useEffect } from 'react';
import { FiEdit, FiTrash2, FiPlus } from 'react-icons/fi';
import axios from 'axios';
import AdminSidebar from '../components/AdminSidebar';
import '../styles/admin.css';

const AdminShows = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [shows, setShows] = useState([]);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingShow, setEditingShow] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [formData, setFormData] = useState({
    movie: '',
    theatre_name: '',
    screen_number: '',
    date: '',
    time: '',
    price_silver: '',
    price_gold: '',
    price_platinum: ''
  });

  useEffect(() => {
    fetchShows();
    fetchMovies();
  }, []);

  const fetchShows = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/api/shows/');
      setShows(response.data);
    } catch (error) {
      console.error('Error fetching shows:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMovies = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/api/movies/');
      setMovies(response.data);
    } catch (error) {
      console.error('Error fetching movies:', error);
    }
  };

  const handleOpenModal = (show = null) => {
    if (show) {
      setEditingShow(show);
      setFormData(show);
    } else {
      setEditingShow(null);
      setFormData({
        movie: '',
        theatre_name: '',
        screen_number: '',
        date: '',
        time: '',
        price_silver: '',
        price_gold: '',
        price_platinum: ''
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingShow(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingShow) {
        await axios.put(`http://127.0.0.1:8000/api/shows/${editingShow.id}/`, formData);
        alert('Show updated successfully');
      } else {
        await axios.post('http://127.0.0.1:8000/api/shows/', formData);
        alert('Show added successfully');
      }
      fetchShows();
      handleCloseModal();
    } catch (error) {
      console.error('Error saving show:', error);
      alert('Error saving show: ' + error.response?.data?.message || error.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this show?')) {
      try {
        await axios.delete(`http://127.0.0.1:8000/api/shows/${id}/`);
        alert('Show deleted successfully');
        fetchShows();
      } catch (error) {
        console.error('Error deleting show:', error);
        alert('Error deleting show');
      }
    }
  };

  const getMovieName = (movieId) => {
    const movie = movies.find(m => m.id === movieId);
    return movie ? movie.title : 'Unknown';
  };

  // Pagination
  const totalPages = Math.ceil(shows.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedShows = shows.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="admin-layout">
      <AdminSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <main className="admin-main">
        <div className="admin-header">
          <h1>Manage Shows</h1>
          <button className="btn btn-primary" onClick={() => handleOpenModal()}>
            <FiPlus size={20} /> Add Show
          </button>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <div className="dashboard-section">
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Show ID</th>
                    <th>Movie</th>
                    <th>Theatre</th>
                    <th>Screen</th>
                    <th>Date & Time</th>
                    <th>Prices</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedShows.map((show) => (
                    <tr key={show.id}>
                      <td className="fw-bold">#{show.id}</td>
                      <td>{getMovieName(show.movie)}</td>
                      <td>{show.theatre_name}</td>
                      <td>{show.screen_number}</td>
                      <td>
                        <small>
                          {new Date(show.date).toLocaleDateString()} {show.time}
                        </small>
                      </td>
                      <td>
                        <small>
                          Silver: ₹{show.price_silver || 0}
                          <br />
                          Gold: ₹{show.price_gold || 0}
                          <br />
                          Platinum: ₹{show.price_platinum || 0}
                        </small>
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-outline-primary me-2"
                          onClick={() => handleOpenModal(show)}
                        >
                          <FiEdit size={16} />
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDelete(show.id)}
                        >
                          <FiTrash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <nav className="mt-4">
              <ul className="pagination justify-content-center">
                <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={() => setCurrentPage(1)}>
                    First
                  </button>
                </li>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <li key={page} className={`page-item ${currentPage === page ? 'active' : ''}`}>
                    <button className="page-link" onClick={() => setCurrentPage(page)}>
                      {page}
                    </button>
                  </li>
                ))}
                <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={() => setCurrentPage(totalPages)}>
                    Last
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        )}

        {/* Show Form Modal */}
        {showModal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <div className="modal-header">
                <h2>{editingShow ? 'Edit Show' : 'Add New Show'}</h2>
                <button className="btn-close" onClick={handleCloseModal} />
              </div>

              <form onSubmit={handleSubmit} className="modal-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Movie *</label>
                    <select
                      className="form-control"
                      name="movie"
                      value={formData.movie}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Movie</option>
                      {movies.map((movie) => (
                        <option key={movie.id} value={movie.id}>
                          {movie.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Theatre Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      name="theatre_name"
                      value={formData.theatre_name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Screen Number</label>
                    <input
                      type="text"
                      className="form-control"
                      name="screen_number"
                      value={formData.screen_number}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Date *</label>
                    <input
                      type="date"
                      className="form-control"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Time *</label>
                    <input
                      type="time"
                      className="form-control"
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Price Silver (₹)</label>
                    <input
                      type="number"
                      className="form-control"
                      name="price_silver"
                      value={formData.price_silver}
                      onChange={handleInputChange}
                      step="10"
                    />
                  </div>
                  <div className="form-group">
                    <label>Price Gold (₹)</label>
                    <input
                      type="number"
                      className="form-control"
                      name="price_gold"
                      value={formData.price_gold}
                      onChange={handleInputChange}
                      step="10"
                    />
                  </div>
                  <div className="form-group">
                    <label>Price Platinum (₹)</label>
                    <input
                      type="number"
                      className="form-control"
                      name="price_platinum"
                      value={formData.price_platinum}
                      onChange={handleInputChange}
                      step="10"
                    />
                  </div>
                </div>

                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {editingShow ? 'Update Show' : 'Add Show'}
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

export default AdminShows;
