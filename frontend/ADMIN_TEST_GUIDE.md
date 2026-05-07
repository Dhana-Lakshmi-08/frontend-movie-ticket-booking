# 🧪 Admin Panel - Testing & Verification Guide

## ✅ Pre-Test Checklist

Before testing, ensure:
- [ ] Backend running on http://127.0.0.1:8000
- [ ] Frontend running on http://localhost:5173
- [ ] Dependencies installed (npm install)
- [ ] No console errors
- [ ] Database populated with test data

---

## 🔐 1. Admin Authentication Testing

### Test Case 1.1: Accessing Login Page
```
Steps:
1. Navigate to http://localhost:5173/admin/login
2. Observe login form displays

Expected Result: ✅
- Login page loads
- Email and password fields visible
- "Login" button visible
- Demo credentials shown below form
```

### Test Case 1.2: Valid Login
```
Steps:
1. Enter email: admin@cinespace.com
2. Enter password: admin123
3. Click "Login" button
4. Wait for redirect

Expected Result: ✅
- Redirects to /admin/dashboard
- adminToken stored in localStorage
- admin_id stored in localStorage
- Admin email stored in localStorage
- Dashboard loads with data
```

### Test Case 1.3: Invalid Login
```
Steps:
1. Enter invalid email: wrong@email.com
2. Enter invalid password: wrong123
3. Click "Login" button

Expected Result: ✅
- Shows error message
- Stays on login page
- No redirect occurs
- No token stored
```

### Test Case 1.4: Logout
```
Steps:
1. Login successfully
2. Click "Logout" in sidebar
3. Observe redirect

Expected Result: ✅
- Redirects to /admin/login
- Tokens cleared from localStorage
- Logout button removes auth
```

---

## 📊 2. Dashboard Testing

### Test Case 2.1: Dashboard Loads
```
Steps:
1. Login with admin credentials
2. Verify dashboard displays

Expected Result: ✅
- Sidebar shows all menu items
- Header shows "Dashboard"
- 5 stat cards displayed (Movies, Shows, Bookings, Users, Revenue)
- Recent bookings table visible
- Quick action buttons visible
```

### Test Case 2.2: Stats Update
```
Steps:
1. Navigate to dashboard
2. Check stat values
3. Compare with backend data

Expected Result: ✅
- Total Movies count correct
- Total Shows count correct
- Total Bookings count correct
- Total Users count correct
- Revenue calculated correctly (sum of booking totals)
```

### Test Case 2.3: Recent Bookings
```
Steps:
1. Dashboard loads
2. Scroll to "Recent Bookings" section
3. Check table data

Expected Result: ✅
- Recent bookings displayed (max 5)
- Booking ID shows
- User name shows
- Amount shows
- Date shows
- Status badge shows
```

### Test Case 2.4: Quick Actions
```
Steps:
1. Look for "Quick Actions" section
2. Click each button

Expected Result: ✅
- "Add Movie" button → goes to /admin/movies
- "Add Show" button → goes to /admin/shows
- "View Bookings" button → goes to /admin/bookings
- "Manage Users" button → goes to /admin/users
```

---

## 🎬 3. Movie Management Testing

### Test Case 3.1: View Movies
```
Steps:
1. Click "Movies" in sidebar
2. Wait for page to load
3. Observe movies displayed

Expected Result: ✅
- Page shows "Manage Movies" title
- "Add Movie" button visible
- Movies displayed in grid
- Each movie card shows:
  - Poster image
  - Title
  - Genre badge
  - Language badge
  - Duration
  - Rating
  - Edit and Delete buttons
```

### Test Case 3.2: Add Movie
```
Steps:
1. Click "Add Movie" button
2. Modal form opens
3. Fill all fields:
   - Title: "Test Movie"
   - Genre: "Action"
   - Duration: "120"
   - Language: "English"
   - Rating: "8.5"
   - Poster URL: "https://example.com/image.jpg"
   - Description: "Test description"
4. Click "Add Movie"

Expected Result: ✅
- Form validates input
- Success message shows
- Modal closes
- New movie appears in grid
- API call successful (check DevTools Network tab)
```

### Test Case 3.3: Edit Movie
```
Steps:
1. Click edit button on any movie card
2. Modal opens with movie data pre-filled
3. Change any field (e.g., rating to 9.0)
4. Click "Update Movie"

Expected Result: ✅
- Form pre-populates with current data
- Field changes update
- Success message shows
- Modal closes
- Movie card updated in grid
- API PUT call successful
```

### Test Case 3.4: Delete Movie
```
Steps:
1. Click delete button on any movie card
2. Confirmation dialog shows
3. Confirm deletion

Expected Result: ✅
- Confirmation dialog appears
- Movie removed from grid
- Success message shows
- API DELETE call successful
```

---

## 🎫 4. Show Management Testing

### Test Case 4.1: View Shows
```
Steps:
1. Click "Shows" in sidebar
2. Wait for page to load
3. Observe table

Expected Result: ✅
- Page shows "Manage Shows" title
- "Add Show" button visible
- Table displays with columns:
  - Show ID
  - Movie
  - Theatre
  - Screen
  - Date & Time
  - Prices
  - Actions
- Pagination shows (if > 10 shows)
```

### Test Case 4.2: Add Show
```
Steps:
1. Click "Add Show" button
2. Modal form opens
3. Select movie from dropdown
4. Fill all fields:
   - Theatre Name: "PVR Cinemas"
   - Screen Number: "A1"
   - Date: future date
   - Time: "19:30"
   - Price Silver: "200"
   - Price Gold: "300"
   - Price Platinum: "400"
5. Click "Add Show"

Expected Result: ✅
- Movie dropdown populated
- Form validates
- Success message shows
- Modal closes
- New show appears in table
- API POST call successful
```

### Test Case 4.3: Edit Show
```
Steps:
1. Click edit button on show row
2. Modal opens with data
3. Change price values
4. Click "Update Show"

Expected Result: ✅
- Pre-populated form shows
- Changes update row
- Success message shows
- Modal closes
- Table updated
- API PUT call successful
```

### Test Case 4.4: Delete Show
```
Steps:
1. Click delete button
2. Confirm deletion

Expected Result: ✅
- Show removed from table
- Success message shows
- Pagination adjusts if needed
```

### Test Case 4.5: Pagination
```
Steps:
1. If more than 10 shows exist
2. Click page numbers at bottom
3. Navigate between pages

Expected Result: ✅
- Page numbers display
- Clicking page loads new data
- Table updates with new shows
- Correct shows per page (10)
```

---

## 📋 5. Booking Management Testing

### Test Case 5.1: View Bookings
```
Steps:
1. Click "Bookings" in sidebar
2. Wait for page to load

Expected Result: ✅
- Page shows "Manage Bookings" title
- "Download Report" button visible
- Search box shows
- Filter dropdown shows
- Table displays bookings
- Table columns show:
  - Booking ID
  - User Name
  - Movie
  - Seats
  - Amount
  - Status
  - Date
  - Actions
- Pagination visible
```

### Test Case 5.2: Search Functionality
```
Steps:
1. Go to bookings page
2. Click search box
3. Type booking ID/user name/movie name
4. Results filter

Expected Result: ✅
- Search box accepts input
- Table filters in real-time
- Shows only matching bookings
- Pagination resets to page 1
- Clear search shows all bookings
```

### Test Case 5.3: Filter by Status
```
Steps:
1. Click filter dropdown
2. Select "Completed"
3. Check table

Expected Result: ✅
- Dropdown shows options:
  - All Bookings
  - Completed
  - Pending
  - Cancelled
- Table filters by status
- Shows correct count
```

### Test Case 5.4: Cancel Booking
```
Steps:
1. Find booking in table
2. Click cancel button
3. Confirm cancellation

Expected Result: ✅
- Confirmation dialog shows
- Booking cancelled
- Success message shows
- Booking removed or status updates
- API DELETE call successful
```

### Test Case 5.5: Download CSV Report
```
Steps:
1. Apply search/filter (optional)
2. Click "Download Report" button
3. Check downloads folder

Expected Result: ✅
- CSV file downloads
- Filename: "bookings-report.csv"
- Opens in Excel/Sheets
- Contains columns: ID, User, Movie, Seats, Amount, Status, Date
- Data matches table
```

### Test Case 5.6: Pagination
```
Steps:
1. If > 10 bookings exist
2. Click different page numbers

Expected Result: ✅
- Pages load correctly
- 10 items per page
- Page numbers highlight current
- First/Last buttons work
```

---

## 👥 6. User Management Testing

### Test Case 6.1: View Users
```
Steps:
1. Click "Users" in sidebar
2. Wait for page to load

Expected Result: ✅
- Page shows "Manage Users" title
- User count badge shows
- Search box visible
- Table displays with columns:
  - User ID
  - Username
  - Email
  - Join Date
  - Last Login
  - Status
- Pagination visible
```

### Test Case 6.2: Search Users
```
Steps:
1. Click search box
2. Type username or email
3. Results filter

Expected Result: ✅
- Search filters table
- Shows matching users
- Real-time filtering
- Clear search shows all
```

### Test Case 6.3: View User Details
```
Steps:
1. Look at user row
2. Check all columns

Expected Result: ✅
- User ID displays
- Username displays
- Email displays
- Join date formatted correctly
- Last login shows (or "Never" if none)
- Status badge shows "Active"
```

### Test Case 6.4: Pagination
```
Steps:
1. Navigate between pages
2. Check pagination

Expected Result: ✅
- Page navigation works
- 10 items per page
- Current page highlighted
```

---

## 📱 7. Responsive Design Testing

### Test Case 7.1: Desktop (> 768px)
```
Steps:
1. Open browser at desktop width (1920x1080)
2. Navigate to each admin page

Expected Result: ✅
- Sidebar always visible
- Sidebar fixed position
- Main content full width
- Multi-column layouts
- Tables display all columns
- No horizontal scroll
```

### Test Case 7.2: Tablet (480-768px)
```
Steps:
1. Resize browser to tablet width (768px)
2. Navigate to each page

Expected Result: ✅
- Sidebar collapses
- Hamburger menu visible
- Two-column layouts
- Tables responsive
- Buttons stack vertically
- Readable text
```

### Test Case 7.3: Mobile (< 480px)
```
Steps:
1. Resize to mobile width (375px)
2. Test all pages

Expected Result: ✅
- Hamburger menu works
- Sidebar overlays when open
- Single column layout
- Touch-friendly buttons
- Tables scroll horizontally
- Text readable
- No overflow
```

### Test Case 7.4: Mobile Sidebar Toggle
```
Steps:
1. View on mobile
2. Click hamburger menu
3. Sidebar opens/closes

Expected Result: ✅
- Hamburger visible on mobile
- Click opens sidebar
- Overlay appears
- Click overlay closes sidebar
- Menu items clickable
```

---

## 🎨 8. UI/UX Testing

### Test Case 8.1: Sidebar Navigation
```
Steps:
1. View sidebar on desktop
2. Hover over menu items
3. Click menu items

Expected Result: ✅
- Sidebar visible and styled
- Menu items highlight on hover
- Active menu shows different style
- Navigation works smoothly
- Icons display
```

### Test Case 8.2: Modals
```
Steps:
1. Open any add/edit modal
2. Close with X button
3. Close with Cancel button
4. Submit form

Expected Result: ✅
- Modal centers on screen
- Overlay behind modal
- X button closes modal
- Cancel button closes modal
- Form submits successfully
- Modal closes after submit
```

### Test Case 8.3: Color Scheme
```
Steps:
1. View all admin pages
2. Check colors

Expected Result: ✅
- Dark blue background (#0f172a)
- Dark slate cards (#1e293b)
- Indigo primary buttons (#6366f1)
- Purple secondary (#8b5cf6)
- Green success badges (#10b981)
- Red danger buttons (#ef4444)
- Consistent theme throughout
```

### Test Case 8.4: Loading States
```
Steps:
1. Go to any page
2. Watch for data loading
3. Check spinner

Expected Result: ✅
- Spinner shows while loading
- Data appears once loaded
- No spinners when data cached
- Smooth transitions
```

### Test Case 8.5: Error Alerts
```
Steps:
1. Try invalid action
2. Check error message

Expected Result: ✅
- Error alerts display
- Clear error messages
- Red background for danger alerts
- Can dismiss alerts
```

---

## 🔒 9. Security Testing

### Test Case 9.1: Protected Routes
```
Steps:
1. Clear localStorage
2. Try accessing /admin/dashboard
3. Observe redirect

Expected Result: ✅
- Redirects to /admin/login
- No dashboard access
- Token required for all admin pages
```

### Test Case 9.2: Token Validation
```
Steps:
1. Login normally
2. Open DevTools
3. Check localStorage

Expected Result: ✅
- adminToken exists
- admin_id exists
- admin_email exists
- Tokens valid format
```

### Test Case 9.3: Logout Clears Auth
```
Steps:
1. Login successfully
2. Click logout
3. Check localStorage
4. Try accessing dashboard

Expected Result: ✅
- Tokens cleared from localStorage
- Redirects to login
- Cannot access admin pages
```

---

## 🔌 10. API Integration Testing

### Test Case 10.1: Movies API
```
Steps:
1. Open DevTools Network tab
2. Add/edit/delete movie
3. Check network requests

Expected Result: ✅
- GET /movies/ called on page load
- POST /movies/ called on add
- PUT /movies/{id}/ called on edit
- DELETE /movies/{id}/ called on delete
- Responses have correct data
```

### Test Case 10.2: Shows API
```
Steps:
1. Open DevTools
2. Navigate to shows page
3. Add/edit/delete show

Expected Result: ✅
- GET /shows/ called
- POST /shows/ on add
- PUT /shows/{id}/ on edit
- DELETE /shows/{id}/ on delete
- Movie dropdown data loads
```

### Test Case 10.3: Bookings API
```
Steps:
1. Open DevTools
2. View bookings page
3. Cancel booking

Expected Result: ✅
- GET /bookings/ called
- DELETE /bookings/{id}/ on cancel
- Search filters on client-side
- CSV export works
```

### Test Case 10.4: Users API
```
Steps:
1. Open DevTools
2. View users page

Expected Result: ✅
- GET /users/ called on load
- User data displays
- Search filters on client-side
```

---

## 📊 11. Performance Testing

### Test Case 11.1: Page Load Time
```
Steps:
1. Open DevTools Performance tab
2. Load dashboard
3. Check load time

Expected Result: ✅
- Page loads < 2 seconds
- API calls < 1 second
- Smooth transitions
```

### Test Case 11.2: Table Performance
```
Steps:
1. Go to bookings page
2. With 100+ bookings
3. Check table scrolling

Expected Result: ✅
- Table scrolls smoothly
- Pagination reduces data
- No lag or stuttering
```

### Test Case 11.3: Image Loading
```
Steps:
1. Go to movies page
2. Check poster images
3. Scroll through

Expected Result: ✅
- Images load correctly
- Lazy loading works
- No broken images
```

---

## 🧹 12. Clean-up Testing

### Test Case 12.1: Clear Cache
```
Steps:
1. Ctrl+Shift+R (hard refresh)
2. Check styles load

Expected Result: ✅
- Styles clear and reload
- Page displays correctly
- No styling issues
```

### Test Case 12.2: Clear localStorage
```
Steps:
1. Open DevTools
2. Clear All Site Data
3. Reload page

Expected Result: ✅
- Redirects to login
- Fresh start
- No errors
```

---

## 📋 Test Results Summary

| Test Area | Status | Notes |
|-----------|--------|-------|
| Authentication | [ ] | |
| Dashboard | [ ] | |
| Movies | [ ] | |
| Shows | [ ] | |
| Bookings | [ ] | |
| Users | [ ] | |
| Responsive | [ ] | |
| UI/UX | [ ] | |
| Security | [ ] | |
| API | [ ] | |
| Performance | [ ] | |

---

## ✅ Final Verification Checklist

- [ ] All pages accessible
- [ ] CRUD operations work
- [ ] Search/filter work
- [ ] Pagination works
- [ ] Export CSV works
- [ ] Mobile responsive
- [ ] Protected routes work
- [ ] Logout clears auth
- [ ] API calls successful
- [ ] No console errors
- [ ] No broken images
- [ ] Loading states show
- [ ] Error messages display
- [ ] All buttons clickable
- [ ] Forms validate

---

## 🚀 Ready for Production!

Once all tests pass, your admin panel is ready for:
1. User testing
2. Quality assurance
3. Production deployment
4. Live usage

---

**Test Document Version:** 1.0  
**Last Updated:** April 26, 2026  
**Status:** Complete
