import React, { useState, useEffect } from 'react';
import { FiUsers, FiFilm, FiShoppingCart, FiTrendingUp, FiArrowRight } from 'react-icons/fi';
import { TfiTicket } from 'react-icons/tfi';
import axios from 'axios';
import AdminSidebar from '../components/AdminSidebar';
import '../styles/admin.css';

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [stats, setStats] = useState({
    totalMovies: 0,
    totalShows: 0,
    totalBookings: 0,
    totalUsers: 0,
    totalRevenue: 0
  });
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch all data from APIs
      const [moviesRes, showsRes, bookingsRes, usersRes] = await Promise.all([
        axios.get('http://127.0.0.1:8000/api/movies/'),
        axios.get('http://127.0.0.1:8000/api/shows/'),
        axios.get('http://127.0.0.1:8000/api/bookings/'),
        axios.get('http://127.0.0.1:8000/api/users/')
      ]).catch(() => []);

      // Calculate stats
      const movies = moviesRes?.data || [];
      const shows = showsRes?.data || [];
      const bookings = bookingsRes?.data || [];
      const users = usersRes?.data || [];

      const totalRevenue = bookings.reduce((sum, b) => sum + (b.total_price || 0), 0);

      setStats({
        totalMovies: movies.length || 0,
        totalShows: shows.length || 0,
        totalBookings: bookings.length || 0,
        totalUsers: users.length || 0,
        totalRevenue: totalRevenue || 0
      });

      // Set recent bookings (last 5)
      setRecentBookings(bookings.slice(-5).reverse());
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ icon: Icon, title, value, color }) => (
    <div className={`stat-card ${color}`}>
      <div className="stat-icon">
        <Icon size={32} />
      </div>
      <div className="stat-content">
        <p className="stat-title">{title}</p>
        <h3 className="stat-value">{value}</h3>
      </div>
    </div>
  );

  return (
    <div className="admin-layout">
      <AdminSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <main className="admin-main">
        <div className="admin-header">
          <h1>Dashboard</h1>
          <p className="text-muted">Welcome back, Admin!</p>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <>
            {/* Stats Cards */}
            <div className="stats-grid">
              <StatCard icon={FiFilm} title="Total Movies" value={stats.totalMovies} color="blue" />
              <StatCard icon={TfiTicket} title="Total Shows" value={stats.totalShows} color="purple" />
              <StatCard icon={FiShoppingCart} title="Total Bookings" value={stats.totalBookings} color="green" />
              <StatCard icon={FiUsers} title="Total Users" value={stats.totalUsers} color="orange" />
              <StatCard icon={FiTrendingUp} title="Total Revenue" value={`₹${stats.totalRevenue.toLocaleString()}`} color="red" />
            </div>

            {/* Recent Bookings Section */}
            <div className="dashboard-section">
              <div className="section-header">
                <h2>Recent Bookings</h2>
                <a href="/admin/bookings" className="btn btn-sm btn-outline-primary">
                  View All <FiArrowRight size={16} />
                </a>
              </div>

              {recentBookings.length > 0 ? (
                <div className="recent-bookings-table">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Booking ID</th>
                        <th>User</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentBookings.map((booking) => (
                        <tr key={booking.id}>
                          <td className="fw-bold">{booking.booking_id || `BK${booking.id}`}</td>
                          <td>{booking.user_name || 'User'}</td>
                          <td className="text-success fw-bold">₹{booking.total_price}</td>
                          <td>
                            <span className="badge bg-success">Completed</span>
                          </td>
                          <td>{new Date(booking.created_at).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="empty-state">
                  <p className="text-muted">No bookings yet</p>
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="dashboard-section">
              <h2>Quick Actions</h2>
              <div className="quick-actions">
                <a href="/admin/movies" className="action-btn">
                  <FiFilm size={24} />
                  <span>Add Movie</span>
                </a>
                <a href="/admin/shows" className="action-btn">
                  <TfiTicket size={24} />
                  <span>Add Show</span>
                </a>
                <a href="/admin/bookings" className="action-btn">
                  <FiShoppingCart size={24} />
                  <span>View Bookings</span>
                </a>
                <a href="/admin/users" className="action-btn">
                  <FiUsers size={24} />
                  <span>Manage Users</span>
                </a>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
