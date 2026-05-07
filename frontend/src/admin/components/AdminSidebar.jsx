import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FiHome, FiFilm, FiUsers, FiShoppingCart, FiLogOut, FiMenu, FiX } from 'react-icons/fi';
import { TfiTicket } from 'react-icons/tfi';
import '../styles/admin.css';

const AdminSidebar = ({ isOpen, setIsOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('admin_id');
    navigate('/admin/login');
  };

  const isActive = (path) => location.pathname === path ? 'active' : '';

  const menuItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: FiHome },
    { path: '/admin/movies', label: 'Movies', icon: FiFilm },
    { path: '/admin/shows', label: 'Shows', icon: TfiTicket },
    { path: '/admin/bookings', label: 'Bookings', icon: FiShoppingCart },
    { path: '/admin/users', label: 'Users', icon: FiUsers }
  ];

  return (
    <>
      {/* Mobile Toggle Button */}
      <button className="sidebar-toggle d-md-none" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>

      {/* Sidebar */}
      <aside className={`admin-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2 className="sidebar-brand">🎬 Admin</h2>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.path}
                href={item.path}
                className={`sidebar-link ${isActive(item.path)}`}
                onClick={() => setIsOpen(false)}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <button className="btn-logout w-100" onClick={handleLogout}>
            <FiLogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && <div className="sidebar-overlay d-md-none" onClick={() => setIsOpen(false)} />}
    </>
  );
};

export default AdminSidebar;
