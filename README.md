# Vibe - Modern User Authentication Demo 🚀

<div align="center">

![Vibe Banner](https://img.shields.io/badge/Vibe-Authentication-purple?style=for-the-badge)
[![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=node.js)](https://nodejs.org/)
[![SQLite](https://img.shields.io/badge/SQLite-Database-003B57?style=flat-square&logo=sqlite)](https://www.sqlite.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)

A beautiful, interactive full-stack authentication application featuring cursor-tracking animations, real-time validation, and modern UI/UX design.

[Live Demo](#) • [Features](#features) • [Getting Started](#getting-started) • [Documentation](#documentation)

</div>

---

## ✨ Features

### 🎨 **Interactive UI/UX**
- **Cursor Tracking** - Buttons subtly follow your mouse cursor within proximity
- **Animated Backgrounds** - Floating morphing blobs with smooth animations
- **Gradient Text & Buttons** - Modern gradient designs with hover effects
- **Smooth Transitions** - Fluid animations throughout the application
- **Backdrop Blur Effects** - Glassmorphism design elements
- **Loading States** - Animated spinners and progress indicators

### 🔐 **Robust Authentication**
- **User Registration** with comprehensive validation
- **Secure Login** system
- **Password Hashing** using bcryptjs (10 salt rounds)
- **Real-time Password Validation**:
  - Minimum 8 characters
  - At least one uppercase letter
  - At least one lowercase letter
  - At least one number
  - At least one special character
- **Email Validation** with regex pattern matching
- **Duplicate Email Prevention**

### 💾 **Database & Backend**
- **SQLite Database** for persistent storage
- **RESTful API** with Express.js
- **Async/Await** patterns for clean code
- **Error Handling** with proper HTTP status codes
- **CORS Enabled** for cross-origin requests
- **Request Validation** with express-validator

### 🎯 **Developer Experience**
- **Hot Reload** in development mode
- **Clean Code Structure** with modular components
- **Custom React Hooks** for reusable logic
- **TypeScript-ready** architecture
- **Seed Script** for sample data
- **Comprehensive Documentation**

---

## 📸 Screenshots

<div align="center">

### Home Page
*Interactive buttons with cursor tracking and animated backgrounds*

### Registration
*Real-time password validation with animated feedback*

### Login
*Clean, modern login interface with smooth animations*

</div>

---

## 🛠️ Tech Stack

### Frontend
- **React 18.2** - UI library
- **Vite 5.0** - Build tool and dev server
- **React Router DOM 6.20** - Client-side routing
- **Tailwind CSS 3.3** - Utility-first CSS framework
- **Axios 1.6** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express 4.18** - Web framework
- **SQLite3 5.1** - Database
- **bcryptjs 2.4** - Password hashing
- **express-validator 7.0** - Request validation
- **CORS 2.8** - Cross-origin resource sharing

### Development Tools
- **Concurrently** - Run multiple commands
- **PostCSS & Autoprefixer** - CSS processing
- **ESLint** - Code linting

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Git**

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/vibe.git
cd vibe
```

2. **Install all dependencies**
```bash
npm run install:all
```

This installs dependencies for:
- Root workspace
- Backend server
- Frontend client

3. **Start the development servers**
```bash
npm run dev
```

This starts:
- **Frontend**: `http://localhost:3000`
- **Backend API**: `http://localhost:3001`

### Alternative: Run Separately

**Backend only:**
```bash
npm run dev:server
```

**Frontend only:**
```bash
npm run dev:client
```

---

## 📁 Project Structure

```
vibe/
├── client/                    # React frontend
│   ├── public/               # Static assets
│   ├── src/
│   │   ├── hooks/           # Custom React hooks
│   │   │   └── useCursorTracking.js  # Cursor tracking logic
│   │   ├── pages/           # Page components
│   │   │   ├── Home.jsx     # Landing page with interactive buttons
│   │   │   ├── Register.jsx # Registration form
│   │   │   └── Login.jsx    # Login form
│   │   ├── utils/           # Utility functions
│   │   │   ├── api.js       # API client
│   │   │   └── validation.js # Client-side validation
│   │   ├── App.jsx          # Root component with routing
│   │   ├── main.jsx         # Application entry point
│   │   └── index.css        # Global styles with animations
│   ├── index.html           # HTML template
│   ├── vite.config.js       # Vite configuration
│   ├── tailwind.config.js   # Tailwind configuration
│   └── package.json
├── server/                   # Express backend
│   ├── server.js            # Main server file with API routes
│   ├── database.js          # Database connection and initialization
│   ├── seed.js              # Database seeding script
│   ├── vibe.db              # SQLite database (created automatically)
│   └── package.json
├── package.json             # Root package.json
├── .gitignore
└── README.md
```

---

## 🔌 API Endpoints

### **POST** `/api/register`
Register a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "errors": [
    "Password must contain at least one uppercase letter",
    "Password must contain at least one number"
  ]
}
```

---

### **POST** `/api/login`
Authenticate a user and log them in.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "errors": ["Invalid email or password"]
}
```

---

### **GET** `/api/users`
Get all registered users (for demo purposes).

**Response (200):**
```json
{
  "success": true,
  "count": 4,
  "users": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "2025-11-13T23:22:30.034Z"
    }
  ]
}
```

---

### **GET** `/api/password-requirements`
Get password validation requirements.

**Response (200):**
```json
{
  "minLength": 8,
  "requireUppercase": true,
  "requireLowercase": true,
  "requireNumber": true,
  "requireSpecialChar": true
}
```

---

## 🎨 Interactive Features Explained

### 1. **Cursor Tracking System**

The cursor tracking is implemented using custom React hooks:

```javascript
// Track cursor position globally
export function useCursorTracking() {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateCursorPosition = (e) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', updateCursorPosition);
    return () => window.removeEventListener('mousemove', updateCursorPosition);
  }, []);

  return cursorPosition;
}
```

**How it works:**
1. Tracks mouse position using `mousemove` event
2. Calculates distance from cursor to button center
3. Applies transform based on proximity (max 300px range)
4. Buttons move up to 15px toward the cursor
5. Smooth transitions create fluid motion

### 2. **Animated Background Blobs**

CSS keyframe animations create organic, floating shapes:

```css
@keyframes blob {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -50px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.9); }
}
```

- Three blobs with staggered delays (0s, 2s, 4s)
- `mix-blend-multiply` for color blending
- `filter: blur-xl` for soft edges

### 3. **Form Validation Animations**

Real-time feedback with smooth animations:

```jsx
{passwordErrors.length > 0 && (
  <div className="animate-slide-in-up">
    {/* Error messages */}
  </div>
)}
```

- `animate-slide-in-up` - Slides in from bottom
- Icons and color-coded messages
- Instant feedback as user types

---

## 🗄️ Database Schema

### **users** Table

| Column | Type | Constraints |
|--------|------|-------------|
| id | INTEGER | PRIMARY KEY, AUTOINCREMENT |
| name | TEXT | NOT NULL |
| email | TEXT | NOT NULL, UNIQUE |
| password | TEXT | NOT NULL (hashed) |
| createdAt | TEXT | NOT NULL (ISO 8601) |

**Indexes:**
- `idx_email` on `email` column for faster lookups

---

## 🌱 Seeding the Database

Add sample users to test the application:

```bash
cd server
npm run seed
```

**Sample Users Created:**
| Name | Email | Password |
|------|-------|----------|
| John Doe | john@example.com | SecurePass123! |
| Jane Smith | jane@example.com | MyPassword456@ |
| Bob Johnson | bob@example.com | StrongPass789# |
| Alice Williams | alice@example.com | SafePassword321$ |

---

## 🔒 Security Features

### Password Security
- **Hashing**: bcryptjs with 10 salt rounds
- **Validation**: Enforced complexity requirements
- **No Plain Text**: Passwords never stored or transmitted unencrypted

### API Security
- **Input Validation**: express-validator for all inputs
- **SQL Injection Prevention**: Parameterized queries with SQLite
- **Error Handling**: Generic error messages to prevent information leakage
- **CORS**: Configured for development (customize for production)

### Best Practices
- Email normalization (lowercase)
- Trimmed inputs
- Unique email constraints
- Proper HTTP status codes

---

## 🎓 Learning Resources

### Key Concepts Demonstrated

1. **React Hooks**
   - `useState` for state management
   - `useEffect` for side effects
   - `useRef` for DOM references
   - Custom hooks for reusable logic

2. **Event Handling**
   - Mouse events (`mousemove`)
   - Form events (`submit`, `change`)
   - Event cleanup to prevent memory leaks

3. **CSS Animations**
   - Keyframe animations
   - Transform properties
   - Transition timing functions
   - Tailwind animation utilities

4. **Backend Development**
   - RESTful API design
   - Database operations (CRUD)
   - Async/await patterns
   - Middleware implementation

5. **Full-Stack Integration**
   - Frontend-backend communication
   - API client setup
   - Error handling across layers
   - Development workflow

---

## 🚧 Roadmap

### Planned Features
- [ ] JWT-based authentication
- [ ] Session management
- [ ] Password reset functionality
- [ ] Email verification
- [ ] Social login (Google, GitHub)
- [ ] User profile management
- [ ] Two-factor authentication
- [ ] Rate limiting
- [ ] PostgreSQL migration option
- [ ] Docker containerization
- [ ] CI/CD pipeline
- [ ] Unit and integration tests

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines
- Follow existing code style
- Add comments for complex logic
- Update documentation for new features
- Test thoroughly before submitting

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👤 Author

**Ralston Raphael**

- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

---

## 🙏 Acknowledgments

- **React** team for the amazing framework
- **Tailwind CSS** for the utility-first approach
- **Express.js** for the minimal web framework
- **Heroicons** for the beautiful SVG icons
- Open source community for inspiration and tools

---

## 📞 Support

If you have any questions or need help:

- 📧 Email: your.email@example.com
- 💬 Open an issue: [GitHub Issues](https://github.com/yourusername/vibe/issues)
- 📖 Documentation: [Wiki](https://github.com/yourusername/vibe/wiki)

---

<div align="center">

Made with ❤️ and lots of ☕

**[⬆ back to top](#vibe---modern-user-authentication-demo-)**

</div>
