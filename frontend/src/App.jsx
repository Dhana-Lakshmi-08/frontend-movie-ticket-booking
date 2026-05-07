import { BrowserRouter, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import Movies from "./components/Movies";
import Shows from "./components/Shows";
import Seats from "./components/Seats";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProtectedRoute from "./components/ProtectedRoute";
import ContactDetails from "./pages/ContactDetails";
import ConfirmBooking from "./pages/ConfirmBooking";
import Payment from "./pages/Payment";
import Success from "./pages/Success";

// Admin Imports
import AdminLogin from "./admin/pages/AdminLogin";
import AdminDashboard from "./admin/pages/AdminDashboard";
import AdminMovies from "./admin/pages/AdminMovies";
import AdminShows from "./admin/pages/AdminShows";
import AdminBookings from "./admin/pages/AdminBookings";
import AdminUsers from "./admin/pages/AdminUsers";
import AdminProtectedRoute from "./admin/components/AdminProtectedRoute";

function AppContent() {
    const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkLogin = () => {
      const token = localStorage.getItem("token");
      setIsLoggedIn(!!token);
    };

    checkLogin();

    window.addEventListener('storage', checkLogin);
    return () => window.removeEventListener('storage', checkLogin);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/login");
  };

  // Check if on admin route
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <>
      {/* Hide header/navbar only on /movies route and admin routes */}
      {location.pathname !== "/movies" && !isAdminRoute && (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
          <a href="/" className="navbar-brand">🎬 CineSphere</a>

          <div className="ms-auto">
            {!isLoggedIn ? (
              <>
                <a href="/login" className="btn btn-success me-2">Login</a>
                <a href="/signup" className="btn btn-warning">Signup</a>
              </>
            ) : (
              <>
                <a href="/movies" className="btn btn-light me-2">Movies</a>
                <button className="btn btn-outline-danger" onClick={handleLogout}>Logout</button>
              </>
            )}
          </div>
        </nav>
      )}

      <main>
        <Routes>
          {/* User Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<ProtectedRoute><Movies /></ProtectedRoute>} />
          <Route path="/shows/:id" element={<Shows />} />
          <Route path="/seats/:id" element={<Seats />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/contact" element={<ContactDetails />} />
          <Route path="/confirm-booking" element={<ConfirmBooking />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/success" element={<Success />} />

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminProtectedRoute><AdminDashboard /></AdminProtectedRoute>} />
          <Route path="/admin/movies" element={<AdminProtectedRoute><AdminMovies /></AdminProtectedRoute>} />
          <Route path="/admin/shows" element={<AdminProtectedRoute><AdminShows /></AdminProtectedRoute>} />
          <Route path="/admin/bookings" element={<AdminProtectedRoute><AdminBookings /></AdminProtectedRoute>} />
          <Route path="/admin/users" element={<AdminProtectedRoute><AdminUsers /></AdminProtectedRoute>} />
        </Routes>
      </main>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
