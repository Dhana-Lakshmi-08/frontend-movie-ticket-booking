# 🎬 CineSphere Admin Panel Documentation

## Overview

This is a complete admin panel for the CineSphere (BookMyShow style) Theatre Booking Application built with React + Vite + Bootstrap and Django REST API.

---

## 📁 Folder Structure

```
src/
├── admin/
│   ├── components/
│   │   ├── AdminSidebar.jsx           # Sidebar navigation component
│   │   └── AdminProtectedRoute.jsx    # Route protection for admin pages
│   ├── pages/
│   │   ├── AdminLogin.jsx             # Admin login page
│   │   ├── AdminDashboard.jsx         # Dashboard with stats
│   │   ├── AdminMovies.jsx            # Movies management
│   │   ├── AdminShows.jsx             # Shows management
│   │   ├── AdminBookings.jsx          # Bookings management
│   │   └── AdminUsers.jsx             # Users management
│   └── styles/
│       └── admin.css                  # Complete admin styling
├── pages/                              # User pages (unchanged)
├── components/                         # User components (unchanged)
└── App.jsx                             # Updated with admin routes
```

---

## 🔐 Admin Login

### Route: `/admin/login`

**Demo Credentials:**
- Email: `admin@cinespace.com`
- Password: `admin123`

**Features:**
- Email + Password authentication
- Token stored in localStorage (`adminToken`)
- Secure login validation
- Automatic redirect to dashboard after login

---

## 📊 Admin Dashboard

### Route: `/admin/dashboard`

**Features:**
- Total Movies count
- Total Shows count
- Total Bookings count
- Total Users count
- Total Revenue (sum of all bookings)
- Recent bookings table (last 5)
- Quick action buttons to navigate to other sections
- Real-time data fetching from API

**Stats Cards:**
- Color-coded by category
- Hover animations
- Click-through navigation

---

## 🎬 Manage Movies

### Route: `/admin/movies`

**CRUD Operations:**
- ✅ Create new movie
- ✅ Read/View all movies
- ✅ Update existing movie
- ✅ Delete movie

**Form Fields:**
- Title (required)
- Genre
- Duration (minutes)
- Language
- Rating (0-10)
- Poster URL
- Description

**UI:**
- Grid layout for movie cards
- Modal form for add/edit
- Movie poster preview
- Edit/Delete action buttons on each card

**API Endpoints Used:**
```
GET    /api/movies/                    # Get all movies
POST   /api/movies/                    # Create movie
PUT    /api/movies/{id}/               # Update movie
DELETE /api/movies/{id}/               # Delete movie
```

---

## 🎫 Manage Shows

### Route: `/admin/shows`

**CRUD Operations:**
- ✅ Create new show
- ✅ Read/View all shows
- ✅ Update existing show
- ✅ Delete show

**Form Fields:**
- Movie (dropdown select)
- Theatre Name
- Screen Number
- Date
- Time
- Price Silver (₹)
- Price Gold (₹)
- Price Platinum (₹)

**UI:**
- Table layout with pagination (10 items per page)
- Modal form for add/edit
- Movie name resolution from movie ID
- Show filtering by date/movie

**API Endpoints Used:**
```
GET    /api/shows/                     # Get all shows
POST   /api/shows/                     # Create show
PUT    /api/shows/{id}/                # Update show
DELETE /api/shows/{id}/                # Delete show
GET    /api/movies/                    # Get movies (for dropdown)
```

---

## 📋 Manage Bookings

### Route: `/admin/bookings`

**Features:**
- View all bookings
- Search by Booking ID, User Name, or Movie
- Filter by payment status (All, Completed, Pending, Cancelled)
- Cancel booking option
- Download CSV report
- Pagination (10 items per page)

**Table Columns:**
- Booking ID
- User Name
- Movie Name
- Seats
- Amount (₹)
- Payment Status (badge)
- Date
- Actions (Cancel button)

**UI:**
- Responsive table
- Search functionality
- Status filter dropdown
- Export to CSV button
- Pagination controls

**API Endpoints Used:**
```
GET    /api/bookings/                  # Get all bookings
DELETE /api/bookings/{id}/             # Cancel booking
```

---

## 👥 Manage Users

### Route: `/admin/users`

**Features:**
- View all registered users
- Search by username or email
- Display user information
- Total user count badge
- Pagination (10 items per page)

**Table Columns:**
- User ID
- Username
- Email
- Join Date
- Last Login
- Status (badge)

**UI:**
- Clean table layout
- Search box for filtering
- User statistics
- Pagination controls

**API Endpoints Used:**
```
GET    /api/users/                     # Get all users
```

---

## 🎨 UI/UX Features

### Design
- **Theme:** Dark elegant admin theme (BookMyShow inspired)
- **Color Scheme:** Blue/Purple gradient primary colors
- **Sidebar:** Sticky left sidebar with navigation
- **Responsive:** Mobile, Tablet, Desktop optimized

### Components
- **Cards:** Hover effects, gradient backgrounds
- **Tables:** Striped rows, hover highlights, pagination
- **Forms:** Modal dialogs, organized fields, validation
- **Buttons:** Primary, Secondary, Danger actions
- **Loading:** Spinner indicators

### Responsive Breakpoints
- **Mobile:** < 480px
- **Tablet:** 480px - 768px
- **Desktop:** > 768px

---

## 🔒 Security Features

1. **Token Authentication**
   - Admin token stored in localStorage
   - Token validation on protected routes
   - Auto-redirect to login if token missing

2. **Protected Routes**
   - `AdminProtectedRoute` component wraps all admin pages
   - Checks for `adminToken` before rendering
   - Redirects unauthenticated users to `/admin/login`

3. **Admin-Only Access**
   - Separate authentication from user login
   - Admin token separate from user token
   - User pages untouched

---

## 🔗 Integration with Backend API

### API Base URL
```javascript
http://127.0.0.1:8000/api/
```

### Required Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/movies/` | GET, POST, PUT, DELETE | Movie management |
| `/shows/` | GET, POST, PUT, DELETE | Show management |
| `/bookings/` | GET, DELETE | Booking management |
| `/users/` | GET | User listing |

### API Response Format Expected
```json
{
  "id": 1,
  "title": "Movie Title",
  // ... other fields
}
```

### Error Handling
- API call errors are caught and logged
- User-friendly error messages displayed
- Fallback empty states when data unavailable

---

## 🚀 Features Implemented

### ✅ Completed
- [x] Admin login page with authentication
- [x] Protected admin routes
- [x] Responsive sidebar navigation
- [x] Dashboard with real-time stats
- [x] Movie CRUD operations
- [x] Show CRUD operations
- [x] Booking management & search
- [x] User management & search
- [x] CSV export for bookings
- [x] Pagination on all tables
- [x] Modal forms for add/edit
- [x] Dark elegant admin theme
- [x] Mobile responsive layout
- [x] Loading indicators
- [x] Error handling

### 🔄 Future Enhancements
- [ ] Admin user management
- [ ] Role-based access control (RBAC)
- [ ] Revenue analytics charts
- [ ] Booking status management
- [ ] Email notifications
- [ ] Advanced reporting
- [ ] User activity logs

---

## 🛠️ Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Ensure Backend is Running
```bash
cd Backend/backend
python manage.py runserver
```

### 3. Start Frontend Dev Server
```bash
cd Frontend/frontend
npm run dev
```

### 4. Access Admin Panel
- **Admin Login:** http://localhost:5173/admin/login
- **Admin Dashboard:** http://localhost:5173/admin/dashboard

### 5. Use Demo Credentials
- Email: `admin@cinespace.com`
- Password: `admin123`

---

## 📝 Usage Guide

### Adding a Movie
1. Navigate to `/admin/movies`
2. Click "Add Movie" button
3. Fill in form fields
4. Click "Add Movie" to submit
5. Movie appears in grid

### Adding a Show
1. Navigate to `/admin/shows`
2. Click "Add Show" button
3. Select movie from dropdown
4. Fill in show details
5. Click "Add Show" to submit
6. Show appears in table

### Cancelling a Booking
1. Navigate to `/admin/bookings`
2. Search for booking (optional)
3. Click "Cancel" button on booking row
4. Confirm cancellation
5. Booking is cancelled

### Downloading Bookings Report
1. Navigate to `/admin/bookings`
2. Apply filters/search (optional)
3. Click "Download Report" button
4. CSV file downloads to your device

---

## 🎨 Color Scheme

```css
--primary-color: #6366f1          /* Indigo */
--secondary-color: #8b5cf6        /* Purple */
--success-color: #10b981          /* Green */
--danger-color: #ef4444           /* Red */
--warning-color: #f59e0b          /* Amber */
--info-color: #0ea5e9             /* Sky */
--dark-bg: #0f172a                /* Dark Blue */
--card-bg: #1e293b                /* Slate */
--border-color: #334155           /* Slate Gray */
```

---

## 📱 Responsive Design

### Mobile (< 480px)
- Hamburger menu for sidebar
- Single column layout
- Full-width modals
- Compact tables

### Tablet (480px - 768px)
- Collapsible sidebar
- Two-column layout
- Adjusted spacing
- Stack buttons vertically

### Desktop (> 768px)
- Fixed sidebar
- Multi-column grids
- Optimal spacing
- Side-by-side buttons

---

## 🔧 File Guide

### AdminSidebar.jsx
- Sidebar navigation component
- Menu items with icons
- Mobile toggle functionality
- Logout button

### AdminProtectedRoute.jsx
- Route protection wrapper
- Token validation
- Redirect to login if unauthorized

### AdminLogin.jsx
- Login form component
- Email/password validation
- Token storage
- Demo credentials display

### AdminDashboard.jsx
- Dashboard stats fetching
- Real-time data loading
- Recent bookings table
- Quick action buttons

### AdminMovies.jsx
- Movie grid display
- Add/Edit modal
- Delete functionality
- Poster preview

### AdminShows.jsx
- Shows table with pagination
- Show form modal
- Movie dropdown selection
- Date/time picker

### AdminBookings.jsx
- Bookings table
- Search functionality
- Status filtering
- CSV export
- Pagination

### AdminUsers.jsx
- Users table
- Search filtering
- User statistics
- Pagination

### admin.css
- Complete styling
- Dark theme
- Responsive design
- Animation effects

---

## 🐛 Troubleshooting

### Login not working
- Check demo credentials
- Ensure localStorage is enabled
- Check browser console for errors

### API calls failing
- Verify backend is running on `http://127.0.0.1:8000`
- Check API endpoints exist
- Verify CORS is enabled

### Styles not loading
- Clear browser cache
- Reload page
- Check admin.css import in components

### Sidebar not showing on mobile
- Check viewport width
- Verify media queries
- Clear CSS cache

---

## 📞 Support

For issues or feature requests, contact development team.

---

**Version:** 1.0.0  
**Last Updated:** April 26, 2026  
**Status:** ✅ Production Ready
