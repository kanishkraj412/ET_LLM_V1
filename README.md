# Enterprise Private LLM Platform
## Phase 1: Initial Prototype

A secure, enterprise-grade private LLM platform where all data stays internal. This is the initial prototype focusing on UI, user authentication, and basic chat interface.

## 🎯 Current Status

**Phase 1 Prototype** - UI + User Model + Basic Chat Flow

### ✅ What's Included
- React-based ChatGPT-like UI
- User authentication (login/logout)
- User roles (admin/user)
- Chat interface with message history
- Clean, enterprise-grade styling
- Mock backend API

### ❌ Not Included Yet
- Real LLM inference
- RAG (Retrieval Augmented Generation)
- Document upload/ingestion
- Vector database
- Fine-tuning

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm

### Installation

1. **Install frontend dependencies:**
```bash
npm install
```

2. **Install backend dependencies:**
```bash
cd server
npm install
cd ..
```

### Running the Application

1. **Start the backend server:**
```bash
cd server
npm start
# Server runs on http://localhost:5000
```

2. **Start the frontend (in a new terminal):**
```bash
npm run dev
# Frontend runs on http://localhost:3000
```

3. **Open your browser:**
Navigate to `http://localhost:3000`

### Test Credentials

**Admin User:**
- Email: `admin@company.com`
- Password: `admin123`

**Regular User:**
- Email: `user@company.com`
- Password: `user123`

## 📁 Project Structure

```
pvllm/
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   │   └── LoginForm.jsx
│   │   ├── Chat/
│   │   │   ├── ChatWindow.jsx
│   │   │   ├── MessageBubble.jsx
│   │   │   └── MessageInput.jsx
│   │   └── Layout/
│   │       ├── Layout.jsx
│   │       ├── Header.jsx
│   │       └── Sidebar.jsx
│   ├── pages/
│   │   ├── Login.jsx
│   │   └── Chat.jsx
│   ├── services/
│   │   └── api.js
│   ├── styles/
│   │   └── main.css
│   ├── App.jsx
│   └── main.jsx
├── server/
│   ├── index.js
│   └── package.json
├── package.json
├── vite.config.js
└── README.md
```

## 🎨 Features

### User Authentication
- Email/password login
- Role-based access (admin/user)
- Session management
- Secure logout

### Chat Interface
- ChatGPT-like UI
- Real-time message display
- Message history
- Typing indicators
- Responsive design

### Enterprise Design
- Clean, professional UI
- Enterprise color scheme
- Accessible components
- Mobile-responsive

## 🔧 Technology Stack

### Frontend
- **React 18** - UI framework
- **React Router** - Navigation
- **Vite** - Build tool
- **Axios** - HTTP client
- **CSS3** - Styling (no frameworks)

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **CORS** - Cross-origin support

## 📝 Development Notes

### Current Implementation
- Mock authentication (in-memory users)
- Mock chat responses
- No database (using in-memory storage)
- Simple token-based auth (not production-ready)

### Next Steps (Phase 2)
1. Real database integration (PostgreSQL)
2. JWT-based authentication
3. Document upload functionality
4. RAG pipeline integration
5. Vector database setup
6. Real LLM inference

## 🔒 Security Notes

⚠️ **This is a prototype.** The current implementation is NOT production-ready:
- Passwords are stored in plain text
- Tokens are simple strings (not JWT)
- No encryption at rest
- No rate limiting
- No input validation/sanitization

**For production**, implement:
- Password hashing (bcrypt)
- JWT tokens
- Database encryption
- Rate limiting
- Input validation
- HTTPS/TLS
- Security headers

## 📄 License

Private - Enterprise Use Only

## 👥 Team

This is the initial prototype for the Enterprise Private LLM platform.

---

**Status:** 🟢 Phase 1 Prototype Complete
**Next:** Phase 2 - Backend Integration & RAG Pipeline

