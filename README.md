# AI-Based Portfolio Generator

A full-stack MERN application that helps users create stunning, professional portfolios with AI-powered content enhancement.

## 🚀 Features

- **User Authentication**: Secure JWT-based authentication system
- **AI Content Enhancement**: Uses OpenAI to refine bios, project descriptions, and experience
- **Multiple Themes**: Choose from 5 professionally designed themes
- **Live Preview**: Real-time portfolio preview
- **Export Options**: Download as HTML/CSS, React component, or PDF
- **Responsive Design**: Mobile-friendly and responsive layouts
- **Easy Customization**: Custom colors, fonts, and layouts

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- OpenAI API Key

## 🛠️ Installation

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Update the `.env` file with your configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-portfolio-generator
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
OPENAI_API_KEY=your_openai_api_key_here
FRONTEND_URL=http://localhost:3000
```

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```bash
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env
```

4. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 📁 Project Structure

```
ai-portfolio-generator/
├── backend/
│   ├── controllers/       # Request handlers
│   ├── models/           # MongoDB schemas
│   ├── routes/           # API routes
│   ├── middleware/       # Authentication & validation
│   ├── services/         # Business logic (AI, Export)
│   ├── server.js         # Entry point
│   └── package.json
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/   # React components
    │   │   ├── auth/    # Authentication components
    │   │   ├── forms/   # Portfolio form components
    │   │   └── layout/  # Layout components
    │   ├── context/     # React Context for state
    │   ├── pages/       # Page components
    │   ├── services/    # API service calls
    │   ├── App.js       # Main app component
    │   └── index.js     # Entry point
    └── package.json
```

## 🔑 Key Technologies

### Backend
- **Express.js**: Web framework
- **MongoDB & Mongoose**: Database
- **JWT**: Authentication
- **OpenAI**: AI content enhancement
- **Puppeteer**: PDF generation
- **Handlebars**: HTML templating

### Frontend
- **React**: UI library
- **React Router**: Navigation
- **Tailwind CSS**: Styling
- **Axios**: HTTP client
- **React Hook Form**: Form handling
- **Framer Motion**: Animations

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Portfolio
- `GET /api/portfolio` - Get user's portfolio
- `PUT /api/portfolio` - Update portfolio
- `POST /api/portfolio/project` - Add project
- `PUT /api/portfolio/project/:id` - Update project
- `DELETE /api/portfolio/project/:id` - Delete project
- `GET /api/portfolio/export/html` - Export as HTML
- `GET /api/portfolio/export/pdf` - Export as PDF
- `GET /api/portfolio/public/:slug` - View public portfolio

### AI Enhancement
- `POST /api/ai/enhance-bio` - Enhance bio
- `POST /api/ai/enhance-project` - Enhance project description
- `POST /api/ai/enhance-experience` - Enhance experience
- `POST /api/ai/enhance-portfolio` - Batch enhance all content

## 🎨 Available Themes

1. **Modern**: Clean, contemporary design
2. **Classic**: Traditional, professional layout
3. **Minimal**: Simple and elegant
4. **Creative**: Bold and artistic
5. **Professional**: Corporate style

## 💡 Usage

1. **Sign Up**: Create a new account
2. **Build Portfolio**: Add personal info, skills, projects, experience
3. **Enhance with AI**: Use AI to improve your content
4. **Customize**: Choose themes, colors, and layouts
5. **Preview**: See live preview of your portfolio
6. **Publish**: Make your portfolio public
7. **Export**: Download as HTML, PDF, or React component

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected API routes
- Input validation
- CORS configuration

## 🚀 Deployment

### Backend Deployment (Example: Heroku)
```bash
cd backend
heroku create your-app-name
git push heroku main
```

### Frontend Deployment (Example: Vercel)
```bash
cd frontend
vercel deploy
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the ISC License.

## 👨‍💻 Author

MERN Stack Developer

## 🙏 Acknowledgments

- OpenAI for AI capabilities
- MongoDB for database
- React and Express communities

---

**Note**: Remember to keep your API keys and secrets secure. Never commit `.env` files to version control.
