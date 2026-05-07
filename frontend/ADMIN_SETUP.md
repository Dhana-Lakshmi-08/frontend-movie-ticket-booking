# Admin Panel Setup & Configuration Guide

## 📦 Installation & Setup

### Step 1: Install Required Dependencies
All dependencies are already included in `package.json`:
```bash
npm install
```

### Step 2: Backend API Setup

Ensure your Django backend has the following endpoints:

#### Movies Endpoints
```
GET    /api/movies/
POST   /api/movies/
GET    /api/movies/{id}/
PUT    /api/movies/{id}/
DELETE /api/movies/{id}/
```

#### Shows Endpoints
```
GET    /api/shows/
POST   /api/shows/
GET    /api/shows/{id}/
PUT    /api/shows/{id}/
DELETE /api/shows/{id}/
```

#### Bookings Endpoints
```
GET    /api/bookings/
POST   /api/bookings/
GET    /api/bookings/{id}/
DELETE /api/bookings/{id}/
```

#### Users Endpoints
```
GET    /api/users/
POST   /api/users/
GET    /api/users/{id}/
PUT    /api/users/{id}/
DELETE /api/users/{id}/
```

### Step 3: Start Services

**Terminal 1 - Backend:**
```bash
cd Backend/backend
python manage.py runserver
```

**Terminal 2 - Frontend:**
```bash
cd Frontend/frontend
npm run dev
```

### Step 4: Access Admin Panel

Open browser and navigate to:
```
http://localhost:5173/admin/login
```

---

## 🔐 Authentication Flow

### Demo Credentials
```
Email:    admin@cinespace.com
Password: admin123
```

### Token Storage
Tokens are stored in `localStorage`:
- **User Token:** `token`
- **Admin Token:** `adminToken`
- **Admin ID:** `admin_id`
- **Admin Email:** `admin_email`

### Authentication Flow Diagram
```
1. User enters email/password
    ↓
2. Credentials validated (demo check)
    ↓
3. Admin token generated & stored in localStorage
    ↓
4. User redirected to /admin/dashboard
    ↓
5. All subsequent requests include token
```

---

## 🔌 API Integration Points

### Movies Page (`AdminMovies.jsx`)

**Fetch Movies:**
```javascript
const response = await axios.get('http://127.0.0.1:8000/api/movies/');
```

**Add Movie:**
```javascript
const response = await axios.post('http://127.0.0.1:8000/api/movies/', {
  title: 'Movie Title',
  genre: 'Action',
  duration: 120,
  language: 'English',
  rating: 8.5,
  image: 'https://...',
  description: 'Movie description'
});
```

**Update Movie:**
```javascript
const response = await axios.put(
  `http://127.0.0.1:8000/api/movies/${movieId}/`,
  formData
);
```

**Delete Movie:**
```javascript
const response = await axios.delete(
  `http://127.0.0.1:8000/api/movies/${movieId}/`
);
```

### Shows Page (`AdminShows.jsx`)

**Fetch Shows with Pagination:**
```javascript
const response = await axios.get('http://127.0.0.1:8000/api/shows/');
// Returns array of shows, handle pagination on frontend
```

**Add Show:**
```javascript
const response = await axios.post('http://127.0.0.1:8000/api/shows/', {
  movie: 1,
  theatre_name: 'PVR Cinemas',
  screen_number: 'A1',
  date: '2026-04-26',
  time: '19:30',
  price_silver: 200,
  price_gold: 300,
  price_platinum: 400
});
```

### Bookings Page (`AdminBookings.jsx`)

**Fetch Bookings:**
```javascript
const response = await axios.get('http://127.0.0.1:8000/api/bookings/');
// Handle search/filter on frontend
```

**Cancel Booking:**
```javascript
const response = await axios.delete(
  `http://127.0.0.1:8000/api/bookings/${bookingId}/`
);
```

**Expected Response:**
```json
{
  "id": 1,
  "booking_id": "BK123ABC",
  "user_name": "John Doe",
  "movie_name": "The Matrix",
  "seats_booked": "A1, A2, A3",
  "total_price": 600,
  "payment_status": "completed",
  "created_at": "2026-04-26T10:30:00Z"
}
```

### Users Page (`AdminUsers.jsx`)

**Fetch Users:**
```javascript
const response = await axios.get('http://127.0.0.1:8000/api/users/');
```

**Expected Response:**
```json
[
  {
    "id": 1,
    "username": "johndoe",
    "email": "john@example.com",
    "date_joined": "2026-01-15T10:30:00Z",
    "last_login": "2026-04-26T10:30:00Z"
  }
]
```

---

## 📊 Expected API Response Formats

### Movie Object
```json
{
  "id": 1,
  "title": "The Quantum Paradox",
  "genre": "Sci-Fi",
  "duration": 148,
  "language": "English",
  "rating": 8.5,
  "image": "https://...",
  "description": "A mind-bending sci-fi thriller..."
}
```

### Show Object
```json
{
  "id": 1,
  "movie": 1,
  "theatre_name": "PVR Cinemas",
  "screen_number": "A1",
  "date": "2026-04-26",
  "time": "19:30",
  "price_silver": 200,
  "price_gold": 300,
  "price_platinum": 400,
  "screen": 1
}
```

### Booking Object
```json
{
  "id": 1,
  "booking_id": "BK1234567ABC",
  "user_id": 5,
  "user_name": "Rajesh Kumar",
  "movie_name": "The Quantum Paradox",
  "show_id": 1,
  "seats_booked": "A1, A2, A3",
  "total_price": 645,
  "payment_status": "completed",
  "created_at": "2026-04-26T10:30:00Z",
  "updated_at": "2026-04-26T10:35:00Z"
}
```

### User Object
```json
{
  "id": 1,
  "username": "johndoe",
  "email": "john@example.com",
  "date_joined": "2026-01-15T10:30:00Z",
  "last_login": "2026-04-26T10:30:00Z",
  "is_active": true
}
```

---

## 🛠️ Environment Variables

Create a `.env` file in `Frontend/frontend/` if you need custom configuration:

```env
VITE_API_URL=http://127.0.0.1:8000/api
VITE_ADMIN_BASE_URL=/admin
VITE_TIMEOUT=30000
```

Then update `src/utils/api.js`:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';
```

---

## 📝 Component Usage Examples

### Using AdminSidebar
```jsx
import AdminSidebar from '../components/AdminSidebar';

function AdminPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  return (
    <div className="admin-layout">
      <AdminSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <main className="admin-main">
        {/* Page content */}
      </main>
    </div>
  );
}
```

### Using AdminProtectedRoute
```jsx
import AdminProtectedRoute from '../components/AdminProtectedRoute';
import AdminDashboard from '../pages/AdminDashboard';

// In App.jsx
<Route 
  path="/admin/dashboard" 
  element={<AdminProtectedRoute><AdminDashboard /></AdminProtectedRoute>}
/>
```

### Making API Calls
```jsx
import axios from 'axios';

const fetchMovies = async () => {
  try {
    const response = await axios.get('http://127.0.0.1:8000/api/movies/');
    setMovies(response.data);
  } catch (error) {
    console.error('Error:', error);
    alert('Error fetching movies: ' + error.message);
  }
};
```

---

## 🔄 Data Flow Examples

### Adding a Movie

1. **User clicks "Add Movie" button**
2. **Modal form opens**
3. **User fills form fields**
4. **Form submitted**
5. **Validation checks (client-side)**
6. **POST request to /api/movies/**
7. **Server validates and creates movie**
8. **Response returned (success/error)**
9. **List refreshed**
10. **Modal closed**
11. **New movie appears in grid**

### Cancelling a Booking

1. **User clicks "Cancel" button on booking**
2. **Confirmation dialog shows**
3. **User confirms**
4. **DELETE request to /api/bookings/{id}/**
5. **Server marks booking as cancelled**
6. **Response returned**
7. **Table refreshed**
8. **Booking removed from view**

---

## 🧪 Testing Checklist

### Admin Login
- [ ] Can access /admin/login
- [ ] Login form displays
- [ ] Valid credentials work
- [ ] Invalid credentials show error
- [ ] Token stored in localStorage
- [ ] Redirects to dashboard after login

### Dashboard
- [ ] Stats load correctly
- [ ] Recent bookings display
- [ ] Quick action buttons work
- [ ] All data fetches from API

### Movies
- [ ] List displays all movies
- [ ] Can add movie
- [ ] Can edit movie
- [ ] Can delete movie
- [ ] Form validation works
- [ ] Images display correctly

### Shows
- [ ] List displays all shows
- [ ] Pagination works
- [ ] Can add show with all fields
- [ ] Movie dropdown populated
- [ ] Can edit show
- [ ] Can delete show

### Bookings
- [ ] List displays all bookings
- [ ] Search functionality works
- [ ] Filter dropdown works
- [ ] Can cancel booking
- [ ] Can download CSV
- [ ] Pagination works

### Users
- [ ] List displays all users
- [ ] Search works
- [ ] User count badge displays
- [ ] Pagination works

### Responsive
- [ ] Works on mobile (< 480px)
- [ ] Works on tablet (480-768px)
- [ ] Works on desktop (> 768px)
- [ ] Sidebar toggles on mobile
- [ ] Tables responsive on mobile

---

## 🐛 Common Issues & Solutions

### Issue: "Failed to fetch" errors
**Solution:**
- Verify backend is running on port 8000
- Check CORS is enabled in Django settings
- Verify API endpoints exist

### Issue: Login not working
**Solution:**
- Clear localStorage
- Check console for errors
- Verify demo credentials in code
- Check network tab in DevTools

### Issue: Styles not loading
**Solution:**
- Clear browser cache (Ctrl+Shift+R)
- Reload page
- Check admin.css import in each component

### Issue: Data not updating
**Solution:**
- Check network tab for API response
- Verify API returns correct data format
- Check console for JavaScript errors

### Issue: Images not loading
**Solution:**
- Verify image URLs are correct
- Check if image URL is accessible
- Use valid HTTPS image URLs when possible

---

## 📈 Performance Tips

1. **Use pagination** - Limit items displayed per page
2. **Lazy load** - Load data only when needed
3. **Cache responses** - Store API responses locally
4. **Debounce search** - Wait before making API calls
5. **Compress images** - Optimize poster images
6. **Minimize re-renders** - Use React.memo for components

---

## 🔐 Security Best Practices

1. **Validate input** - Check data before sending to API
2. **Sanitize output** - Escape user input when displaying
3. **Secure tokens** - Don't expose tokens in logs
4. **HTTPS in production** - Always use HTTPS
5. **CORS properly** - Only allow trusted domains

---

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Django REST Framework](https://www.django-rest-framework.org/)
- [Axios Documentation](https://axios-http.com/)
- [Bootstrap Documentation](https://getbootstrap.com/)

---

**Version:** 1.0.0  
**Last Updated:** April 26, 2026
