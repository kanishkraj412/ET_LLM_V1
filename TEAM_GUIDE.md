# Team Development Guide
## Enterprise Private LLM - Phase 1 Prototype

This document is for your development team to quickly understand the codebase and start contributing.

## 📋 What We Built

### Frontend (React)
- **Login Page** - User authentication with email/password
- **Chat Interface** - ChatGPT-like UI with message bubbles
- **Layout Components** - Header with user menu, Sidebar navigation
- **User Model** - Basic user entity with roles (admin/user)

### Backend (Node.js/Express)
- **Authentication API** - Login/logout endpoints
- **Chat API** - Mock chat responses
- **User Management** - In-memory user storage (prototype)

## 🏗️ Architecture Overview

```
User Browser
    ↓
React Frontend (Port 3000)
    ↓ HTTP Requests
Express Backend (Port 5000)
    ↓
Mock Data (In-Memory)
```

## 📂 Key Files to Understand

### Frontend Structure
- `src/App.jsx` - Main app router and auth state
- `src/pages/Login.jsx` - Login page logic
- `src/pages/Chat.jsx` - Chat page with message handling
- `src/services/api.js` - All API calls (axios setup)
- `src/styles/main.css` - All styling (CSS variables for theming)

### Backend Structure
- `server/index.js` - Express server with all routes
- Mock users array (lines 9-25) - Test credentials
- Token storage (line 28) - Simple token management

## 🔑 User Model

Current user structure:
```javascript
{
  id: string,
  name: string,
  email: string,
  password: string,  // ⚠️ Plain text in prototype
  role: 'admin' | 'user',
  isActive: boolean
}
```

## 🎨 Styling Approach

- **CSS Variables** - All colors/spacing in `:root` (easy to theme)
- **Component-based CSS** - Each component has its own section
- **No CSS Framework** - Pure CSS for full control
- **Responsive** - Mobile-friendly breakpoints

## 🚀 Development Workflow

### 1. Start Backend
```bash
cd server
npm install  # First time only
npm start
```

### 2. Start Frontend (new terminal)
```bash
npm install  # First time only
npm run dev
```

### 3. Test Login
- Admin: `admin@company.com` / `admin123`
- User: `user@company.com` / `user123`

## 🔧 Common Tasks

### Adding a New Component
1. Create file in `src/components/[Category]/ComponentName.jsx`
2. Import and use in parent component
3. Add styles in `src/styles/main.css` (new section)

### Adding a New API Endpoint
1. Add route in `server/index.js`
2. Add service method in `src/services/api.js`
3. Use in component via `chatService` or `authService`

### Modifying User Model
1. Update user structure in `server/index.js` (users array)
2. Update TypeScript types (if added later)
3. Update UI components that display user info

## ⚠️ Important Notes

### Security (Prototype Limitations)
- ❌ Passwords are plain text
- ❌ Tokens are simple strings (not JWT)
- ❌ No encryption
- ✅ These will be fixed in Phase 2

### Data Storage
- Currently in-memory (lost on server restart)
- Phase 2 will add PostgreSQL
- Phase 2 will add proper session management

## 🐛 Debugging Tips

### Frontend Issues
- Check browser console for errors
- Verify API calls in Network tab
- Check `localStorage` for token/user data

### Backend Issues
- Check terminal for server logs
- Verify port 5000 is not in use
- Test endpoints with Postman/curl

### Common Issues
- **CORS errors** - Backend must be running
- **401 Unauthorized** - Token expired or invalid
- **Port conflicts** - Change ports in config files

## 📝 Code Style

- **Components** - Functional components with hooks
- **Naming** - PascalCase for components, camelCase for functions
- **File Structure** - One component per file
- **Comments** - Explain "why", not "what"

## 🎯 Next Steps (Phase 2)

1. **Database Integration**
   - PostgreSQL setup
   - User table schema
   - Session management

2. **Real Authentication**
   - JWT tokens
   - Password hashing (bcrypt)
   - Refresh tokens

3. **Document Upload**
   - File upload UI
   - File processing backend
   - Storage integration

4. **RAG Pipeline**
   - Vector database (FAISS/Milvus)
   - Embedding generation
   - Document chunking

## 💡 Tips for Team

- **Start Simple** - Don't over-engineer in Phase 1
- **Keep It Clean** - Code should be readable by new team members
- **Test Manually** - Automated tests come in Phase 2
- **Document Changes** - Update this guide as you add features

## ❓ Questions?

If you're stuck:
1. Check the README.md
2. Review the code comments
3. Ask the team lead
4. Check the architecture diagrams (if available)

---

**Remember:** This is a prototype. Focus on getting it working, not perfect. We'll refactor and harden in Phase 2.

