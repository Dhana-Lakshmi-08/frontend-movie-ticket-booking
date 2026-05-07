# 🎬 CineSphere Admin Panel - Quick Reference

## 📱 All Routes

### User Routes (Existing)
```
/                    → Home page
/login               → User login
/signup              → User signup
/movies              → Available movies (requires login)
/shows/:id           → Show timings for movie
/seats/:id           → Seat selection
/contact             → Contact details form
/confirm-booking     → Booking confirmation
/payment             → Payment page
/success             → Booking success
```

### Admin Routes (New)
```
/admin/login         → Admin login page
/admin/dashboard     → Dashboard with stats
/admin/movies        → Manage movies
/admin/shows         → Manage shows
/admin/bookings      → Manage bookings
/admin/users         → Manage users
```

---

## 🔐 Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@cinespace.com | admin123 |

---

## 📊 Dashboard Stats

| Card | Shows |
|------|-------|
| 🎬 Total Movies | Count of all movies |
| 🎫 Total Shows | Count of all shows |
| 🛒 Total Bookings | Count of all bookings |
| 👥 Total Users | Count of all users |
| 💰 Total Revenue | Sum of all booking amounts |

---

## 🎬 Movies Features

| Feature | Action |
|---------|--------|
| **View** | Display all movies in grid |
| **Add** | Click "Add Movie" button → Fill form → Submit |
| **Edit** | Click edit button on movie card → Modify form → Submit |
| **Delete** | Click delete button → Confirm → Movie removed |
| **Search** | Grid layout (no search on this page) |

**Movie Fields:**
- Title (required)
- Genre
- Duration (minutes)
- Language
- Rating (0-10)
- Poster URL
- Description

---

## 🎫 Shows Features

| Feature | Action |
|---------|--------|
| **View** | Display shows in table with pagination |
| **Add** | Click "Add Show" button → Fill form → Submit |
| **Edit** | Click edit icon → Modify form → Submit |
| **Delete** | Click delete icon → Confirm → Show removed |
| **Search** | Grid-based (no search on this page) |
| **Pagination** | 10 items per page |

**Show Fields:**
- Movie (dropdown)
- Theatre Name
- Screen Number
- Date
- Time
- Price Silver (₹)
- Price Gold (₹)
- Price Platinum (₹)

---

## 📋 Bookings Features

| Feature | Action |
|---------|--------|
| **View** | Display all bookings in table |
| **Search** | Search by Booking ID, User Name, Movie |
| **Filter** | Filter by status (All, Completed, Pending, Cancelled) |
| **Cancel** | Click cancel button → Confirm → Booking cancelled |
| **Export** | Click "Download Report" → CSV file downloads |
| **Pagination** | 10 items per page |

**Table Columns:**
- Booking ID
- User Name
- Movie Name
- Seats
- Amount (₹)
- Status (badge)
- Date
- Actions

---

## 👥 Users Features

| Feature | Action |
|---------|--------|
| **View** | Display all users in table |
| **Search** | Search by username or email |
| **Filter** | None (search only) |
| **Stats** | Total user count badge |
| **Pagination** | 10 items per page |

**Table Columns:**
- User ID
- Username
- Email
- Join Date
- Last Login
- Status

---

## 🎨 UI Elements

### Colors
```
Primary:      #6366f1 (Indigo)
Secondary:   #8b5cf6 (Purple)
Success:     #10b981 (Green)
Danger:      #ef4444 (Red)
Warning:     #f59e0b (Amber)
Background:  #0f172a (Dark Blue)
Card:        #1e293b (Slate)
```

### Components
- **Cards** - Stat cards with icons
- **Tables** - Responsive with pagination
- **Modals** - Forms for add/edit
- **Buttons** - Primary, Secondary, Danger
- **Badges** - Status indicators
- **Search** - Text input with icon
- **Dropdowns** - Select menus
- **Forms** - Organized input fields

---

## ⌨️ Keyboard Shortcuts

| Action | Key |
|--------|-----|
| Logout | Click logout button in sidebar |
| Go Home | Click logo |
| Navigate | Click menu items in sidebar |
| Close Modal | Press ESC or click X button |

---

## 🔄 Common Workflows

### Adding a Movie
```
1. Click "Add Movie" button
2. Fill in Title, Genre, Duration, Language, Rating, Poster URL
3. Add Description
4. Click "Add Movie"
5. Movie appears in grid
```

### Adding a Show
```
1. Click "Add Show" button
2. Select Movie from dropdown
3. Enter Theatre Name, Screen Number
4. Select Date and Time
5. Enter Prices (Silver, Gold, Platinum)
6. Click "Add Show"
7. Show appears in table
```

### Cancelling a Booking
```
1. Find booking in table
2. Use search/filter if needed
3. Click "Cancel" button
4. Confirm cancellation
5. Booking status updated
```

### Downloading Bookings Report
```
1. Apply search/filter (optional)
2. Click "Download Report" button
3. CSV file downloads
4. Open in Excel/Sheets
```

### Searching for User
```
1. Go to Users page
2. Click search box
3. Type username or email
4. Table filters automatically
```

---

## 📈 API Integration

### Base URL
```
http://127.0.0.1:8000/api
```

### Endpoints Used
- GET/POST/PUT/DELETE `/movies/`
- GET/POST/PUT/DELETE `/shows/`
- GET/DELETE `/bookings/`
- GET `/users/`

### Response Format
```json
{
  "id": 1,
  "field": "value"
  // ... other fields
}
```

---

## 🚀 Performance

- **Page Load Time:** < 2 seconds
- **API Response Time:** < 1 second
- **Pagination:** 10 items per page
- **Search:** Real-time filtering
- **Images:** Lazy loaded

---

## 📱 Responsive Breakpoints

| Device | Width | Layout |
|--------|-------|--------|
| Mobile | < 480px | Single column |
| Tablet | 480-768px | 2 columns |
| Desktop | > 768px | Multi-column |

---

## 🔒 Security

- Admin authentication required
- Token-based access
- Separate admin login
- Auto-redirect on unauthorized
- Secure localStorage

---

## 💾 Local Storage Keys

```javascript
adminToken      // Admin authentication token
admin_id        // Admin user ID
admin_email     // Admin email address
```

---

## 🛠️ Troubleshooting Quick Tips

| Issue | Solution |
|-------|----------|
| Login fails | Check demo credentials, clear cache |
| API errors | Verify backend running on :8000 |
| Styles broken | Hard refresh (Ctrl+Shift+R) |
| Table empty | Check API response in DevTools |
| Images missing | Verify URL is accessible |

---

## 📞 File Reference

| File | Purpose |
|------|---------|
| AdminLogin.jsx | Login form |
| AdminDashboard.jsx | Main dashboard |
| AdminMovies.jsx | Movie management |
| AdminShows.jsx | Show management |
| AdminBookings.jsx | Booking management |
| AdminUsers.jsx | User listing |
| AdminSidebar.jsx | Navigation menu |
| AdminProtectedRoute.jsx | Route protection |
| admin.css | All styling |
| api.js | API configuration |

---

## 🎯 Next Steps

1. ✅ Login to admin panel
2. ✅ Add a test movie
3. ✅ Add a test show
4. ✅ View bookings
5. ✅ Export bookings report
6. ✅ Manage users

---

## 📚 External Links

- [React Docs](https://react.dev)
- [Django REST](https://www.django-rest-framework.org/)
- [Axios Docs](https://axios-http.com/)

---

**Quick Start:** 
1. npm run dev
2. Visit http://localhost:5173/admin/login
3. Use demo credentials
4. Start managing!

---

**Version:** 1.0.0 | **Last Updated:** April 26, 2026
