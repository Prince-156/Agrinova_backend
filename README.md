# Agrinova Backend API

AI-powered crop disease detection backend built with Node.js, Express, and MySQL.

## 🚀 Features

- **User Authentication**: JWT-based registration and login
- **Crop Disease Detection**: AI-powered image analysis
- **Scan Management**: Store and retrieve scan history
- **RESTful API**: Clean and documented endpoints
- **Database Integration**: MySQL with Sequelize ORM
- **File Upload**: Secure image upload handling
- **Security**: Helmet, CORS, input validation

## 📋 Prerequisites

- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

## ⚡ Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/agrinova-backend.git
   cd agrinova-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your configuration:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_NAME=agrinova_2
   DB_USER=root
   DB_PASSWORD=your_password
   JWT_SECRET=your_secret_key
   ```

4. **Database Setup**
   ```sql
   CREATE DATABASE agrinova_2;
   ```

5. **Start the server**
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   ```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Scans
- `POST /api/scans` - Upload and analyze crop image
- `GET /api/scans` - Get user's scan history
- `GET /api/scans/:id` - Get specific scan
- `DELETE /api/scans/:id` - Delete scan

### Health Check
- `GET /health` - Server health status

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL
- **ORM**: Sequelize
- **Authentication**: JWT
- **File Upload**: Multer
- **Security**: Helmet, CORS
- **Validation**: Express Validator

## 📁 Project Structure

```
src/
├── config/          # Database configuration
├── controllers/     # Route controllers
├── middlewares/     # Custom middlewares
├── models/          # Database models
├── routes/          # API routes
├── services/        # Business logic
└── server.js        # Entry point
```

## 🔒 Security Features

- JWT token authentication
- Password hashing with bcrypt
- Input validation and sanitization
- CORS protection
- Helmet security headers
- File upload restrictions

## 🚀 Deployment

### Heroku
```bash
heroku create agrinova-backend
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your_secret
git push heroku main
```

### Docker
```bash
docker build -t agrinova-backend .
docker run -p 3000:3000 agrinova-backend
```

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 3000 |
| `NODE_ENV` | Environment | development |
| `DB_HOST` | Database host | localhost |
| `DB_PORT` | Database port | 3306 |
| `DB_NAME` | Database name | agrinova_2 |
| `DB_USER` | Database user | root |
| `DB_PASSWORD` | Database password | - |
| `JWT_SECRET` | JWT secret key | - |
| `JWT_EXPIRES_IN` | JWT expiration | 7d |
| `PLANT_ID_API_KEY` | Plant.id API key | - |

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👥 Authors

- Your Name - [@yourusername](https://github.com/yourusername)

## 🙏 Acknowledgments

- Plant.id API for disease detection
- Express.js community
- Sequelize ORM team