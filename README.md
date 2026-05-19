# Task Manager - Frontend UI Documentation

A modern, responsive frontend interface for the Task Management API built with HTML, CSS, and JavaScript.

## 📋 Overview

This frontend application provides a complete user interface for task management operations including:

- User Registration
- User Login/Logout
- Create Tasks
- View Tasks
- Responsive Design (mobile & desktop)

## 📂 File Structure

```
├── index.html          # Main HTML structure
├── style.css           # Complete styling and responsive design
├── script.js           # JavaScript functionality and API integration
└── README.md           # Documentation (this file)
```

## 🚀 Getting Started

### Prerequisites

- A web browser (Chrome, Firefox, Safari, Edge)
- The PHP backend API running on your local server
- PHP backend setup with MySQL database

### Installation Steps

1. **Copy Frontend Files**
   - Place `index.html`, `style.css`, and `script.js` in your web server's public directory
   - Example: `htdocs/` for XAMPP or `www/` for other servers

2. **Configure API Base URL**
   - Open `script.js` in your text editor
   - Update the `API_BASE_URL` variable with your API path:

   ```javascript
   const API_BASE_URL = "http://localhost/path-to-your-api";
   // Example: 'http://localhost:8080/api' or 'http://yourserver.com/api'
   ```

3. **Access the Application**
   - Open your browser and navigate to:
   ```
   http://localhost/path-to-frontend/index.html
   ```

## 🎯 Features

### 1. Authentication System

- **Register**: Create new user account with username and password
  - Password validation (minimum 3 characters)
  - Password confirmation field
  - Username uniqueness check via API
- **Login**: Secure login with credentials
  - Session persistence using localStorage
  - Token-based authentication
  - Automatic session restoration on page reload
- **Logout**: Secure logout functionality
  - Clear session data
  - Remove authentication token
  - Redirect to login page

### 2. Task Management

- **Add Task**: Create new tasks with descriptions
  - Rich text support
  - Form validation
  - Real-time success/error feedback
- **View Tasks**: Display all user tasks
  - Task count display
  - Timestamps for each task
  - Empty state messaging
- **Delete Task**: Remove tasks from UI
  - Confirmation dialog
  - Smooth animations
  - Updated task count

### 3. User Experience

- **Modern Design**: Clean, professional interface with gradient backgrounds
- **Responsive Layout**: Optimized for mobile, tablet, and desktop
- **Loading States**: Visual feedback during API operations
- **Error Handling**: Clear error messages and field validation
- **Session Management**: Automatic login persistence
- **Keyboard Shortcuts**:
  - `Ctrl+K` - Focus task input
  - `Escape` - Clear task input

## 🎨 Design Features

### Color Scheme

- **Primary**: Indigo (#6366f1)
- **Secondary**: Emerald (#10b981)
- **Danger**: Red (#ef4444)
- **Background**: Light Gray (#f9fafb)

### Typography

- **Font Family**: System fonts (segoe UI, Roboto, etc.)
- **Headings**: 20-28px, Bold
- **Body**: 14-16px, Regular

### Components

- Gradient authentication background
- Card-based layouts
- Form inputs with focus states
- Animated loading spinner
- Success/Error message alerts
- Task cards with hover effects
- Responsive navigation bar

## 📱 Responsive Breakpoints

- **Desktop**: Full featured interface (>768px)
- **Tablet**: Adjusted layouts (481px - 768px)
- **Mobile**: Optimized single-column layout (<480px)

## 🔐 Security Features

- **Password Hashing**: Server-side password hashing (backend)
- **Token Authentication**: JWT-like token system
- **Input Validation**: Client and server-side validation
- **HTTPS Ready**: Compatible with HTTPS deployment
- **XSS Protection**: HTML escaping for user inputs
- **CORS Compatible**: Ready for cross-origin requests

## 🔗 API Integration

### Endpoints Used

#### 1. Registration

```javascript
POST /register.php
Body: {
  "username": "string",
  "password": "string"
}
Response: { "status": "success" | "error" }
```

#### 2. Login

```javascript
POST /login.php
Body: {
  "username": "string",
  "password": "string"
}
Response: {
  "status": "success" | "error",
  "token": "string" // on success
}
```

#### 3. Logout

```javascript
POST /logout.php
Headers: { "Authorization": "token" }
Response: { "status": "success", "message": "..." }
```

#### 4. Add Task

```javascript
POST /add_task.php
Headers: { "Authorization": "token" }
Body: { "task": "string" }
Response: { "status": "task added" | "error" }
```

#### 5. Get Tasks

```javascript
GET /get_task.php
Headers: { "Authorization": "token" }
Response: Array of task objects
```

## 📝 Usage Examples

### User Registration

1. Click "Sign up" link on login form
2. Enter desired username
3. Create password (minimum 3 characters)
4. Confirm password
5. Click "Sign Up" button
6. Account created successfully

### User Login

1. Enter username
2. Enter password
3. Click "Sign In" button
4. Token stored in browser
5. Redirected to dashboard

### Create Task

1. Enter task description in text area
2. Click "Add Task" button
3. Task appears in task list
4. Task count updates

### View Tasks

- All tasks displayed in task list section
- Shows timestamp for each task
- Empty state when no tasks exist

### Logout

1. Click "Logout" button in navbar
2. Session cleared
3. Redirected to login page

## 🐛 Troubleshooting

### API Connection Issues

**Problem**: Cannot connect to API

```
Solution:
1. Check API_BASE_URL in script.js
2. Ensure PHP server is running
3. Check for CORS issues (if on different domain)
4. Open browser console (F12) for error messages
```

**Problem**: CORS errors

```
Solution:
1. Add CORS headers to PHP backend:
   header("Access-Control-Allow-Origin: *");
   header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
   header("Access-Control-Allow-Headers: Content-Type, Authorization");
```

### Authentication Issues

**Problem**: Login not working

```
Solution:
1. Verify username/password are correct
2. Check database connection
3. Ensure password hashing is configured
4. Check browser console for error details
```

**Problem**: Token not persisting

```
Solution:
1. Check localStorage is enabled in browser
2. Check browser privacy settings
3. Try clearing browser cache
4. Check console for localStorage errors
```

### Display Issues

**Problem**: Styling not loading

```
Solution:
1. Verify style.css is in same directory
2. Check browser cache (Ctrl+Shift+Delete)
3. Check file permissions
4. Verify CSS file path in index.html
```

**Problem**: Responsive layout broken

```
Solution:
1. Check viewport meta tag in HTML
2. Verify CSS media queries
3. Test in different browsers
4. Check browser zoom level (should be 100%)
```

## 🔧 Customization

### Change Primary Color

Edit in `style.css`:

```css
:root {
  --primary-color: #6366f1; /* Change this */
  --primary-dark: #4f46e5; /* And this */
}
```

### Modify Task Display

Edit `renderTasks()` function in `script.js`:

```javascript
function renderTasks() {
  // Customize task card HTML here
}
```

### Add New Features

- Delete task backend integration
- Edit task functionality
- Task categories/tags
- Task priority levels
- Due dates
- Task notes

## 📊 Browser Support

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- IE 11: ⚠️ Requires polyfills

## 🚀 Deployment

### Local Development

```bash
# Start your PHP server
php -S localhost:8000

# Open in browser
http://localhost:8000/index.html
```

### Production Deployment

1. Update API_BASE_URL to production URL
2. Enable HTTPS
3. Configure CORS headers properly
4. Set proper file permissions
5. Add rate limiting on API
6. Implement CSP headers
7. Minify CSS and JavaScript

## 📚 Additional Resources

- [MDN Web Docs](https://developer.mozilla.org/)
- [Fetch API Documentation](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [localStorage API](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [CSS Grid & Flexbox](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout)

## 📝 License

This frontend application is provided as-is for educational purposes.

## 👨‍💻 Support

For issues or questions:

1. Check the Troubleshooting section
2. Review browser console (F12 → Console tab)
3. Check Network tab for API errors
4. Verify backend configuration
5. Test API endpoints with Postman

---

**Last Updated**: May 2026
**Version**: 1.0.0
