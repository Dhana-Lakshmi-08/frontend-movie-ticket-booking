import React, { useState, useEffect } from 'react';
import { FiSearch, FiTrash2, FiDownload } from 'react-icons/fi';
import axios from 'axios';
import AdminSidebar from '../components/AdminSidebar';
import '../styles/admin.css';

const AdminBookings = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    fetchBookings();
  }, []);

  useEffect(() => {
    filterBookings();
  }, [bookings, searchTerm, filterStatus]);

  const fetchBookings = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/api/bookings/');
      setBookings(response.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterBookings = () => {
    let filtered = bookings;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (booking) =>
          booking.booking_id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          booking.user_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          booking.movie_name?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by status
    if (filterStatus !== 'all') {
      filtered = filtered.filter((booking) => booking.payment_status === filterStatus);
    }

    setFilteredBookings(filtered);
    setCurrentPage(1);
  };

  const handleCancelBooking = async (id) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await axios.delete(`http://127.0.0.1:8000/api/bookings/${id}/`);
        alert('Booking cancelled successfully');
        fetchBookings();
      } catch (error) {
        console.error('Error cancelling booking:', error);
        alert('Error cancelling booking');
      }
    }
  };

  const handleDownloadReport = () => {
    // Generate CSV export
    const csv = [
      ['Booking ID', 'User Name', 'Movie Name', 'Seats', 'Amount', 'Status', 'Date'],
      ...filteredBookings.map((b) => [
        b.booking_id || `BK${b.id}`,
        b.user_name || 'N/A',
        b.movie_name || 'N/A',
        b.seats_booked || 'N/A',
        b.total_price || 0,
        b.payment_status || 'Pending',
        new Date(b.created_at).toLocaleDateString()
      ])
    ]
      .map((row) => row.join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'bookings-report.csv';
    a.click();
  };

  // Pagination
  const totalPages = Math.ceil(filteredBookings.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedBookings = filteredBookings.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="admin-layout">
      <AdminSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <main className="admin-main">
        <div className="admin-header">
          <h1>Manage Bookings</h1>
          <button className="btn btn-outline-primary" onClick={handleDownloadReport}>
            <FiDownload size={20} /> Download Report
          </button>
        </div>

        {/* Filters */}
        <div className="filters-section">
          <div className="search-box">
            <FiSearch size={20} />
            <input
              type="text"
              className="form-control"
              placeholder="Search by Booking ID, User Name, or Movie..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            className="form-control filter-select"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">All Bookings</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="cancelled">Cancelled</option>
          </select>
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
                    <th>Booking ID</th>
                    <th>User Name</th>
                    <th>Movie</th>
                    <th>Seats</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedBookings.length > 0 ? (
                    paginatedBookings.map((booking) => (
                      <tr key={booking.id}>
                        <td className="fw-bold">{booking.booking_id || `BK${booking.id}`}</td>
                        <td>{booking.user_name || 'User'}</td>
                        <td>{booking.movie_name || 'N/A'}</td>
                        <td>
                          <small>{booking.seats_booked || 'N/A'}</small>
                        </td>
                        <td className="text-success fw-bold">₹{booking.total_price || 0}</td>
                        <td>
                          <span
                            className={`badge ${
                              booking.payment_status === 'completed'
                                ? 'bg-success'
                                : booking.payment_status === 'pending'
                                ? 'bg-warning'
                                : 'bg-danger'
                            }`}
                          >
                            {booking.payment_status || 'Pending'}
                          </span>
                        </td>
                        <td>{new Date(booking.created_at || new Date()).toLocaleDateString()}</td>
                        <td>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleCancelBooking(booking.id)}
                            title="Cancel Booking"
                          >
                            <FiTrash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="text-center text-muted py-4">
                        No bookings found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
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
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminBookings;
