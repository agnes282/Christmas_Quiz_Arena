# 🎄 Christmas Quiz Arena

A festive, full-stack Christmas quiz application where users can answer 10 multiple-choice questions, view their scores, and compete on a leaderboard.

## ✨ Features

- Festive Christmas-themed user interface.
- Player nickname entry.
- 10 multiple-choice quiz questions.
- One question displayed at a time.
- Countdown timer.
- Server-side answer validation and score calculation.
- Results screen displaying the final score.
- Leaderboard showing the top 10 scores.
- MongoDB database for storing quiz results.
- Responsive design.

## 🛠️ Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- CSS

**Backend**
- Node.js
- Express.js
- JavaScript (CommonJS)

**Database**
- MongoDB
- Mongoose

**DevOps and Deployment**
- Docker
- Docker Compose
- GitHub
- GitHub Actions
- AWS EC2

## 📁 Project Structure

```text
Christmas_Quiz_Arena_App/
├── frontend/
├── backend/
├── Dockerfile.frontend
├── Dockerfile.backend
├── docker-compose.yml
├── .dockerignore
├── .env.example
├── .gitignore
└── README.md
```

## 🚀 Running the Project Locally

### Prerequisites
- Node.js
- Docker Desktop
- Git

### Run using Docker Compose

1. Clone the repository.
2. Navigate to the project directory.
3. Configure the required environment variables if needed.
4. Start the application:

```bash
docker compose up -d --build
```

5. Open the application:

Frontend: http://localhost:5174

Backend health check: http://localhost:5001/api/health

### Stop the application

```bash
docker compose down
```

## 🗄️ Database

MongoDB is used to store player nicknames, quiz scores, and timestamps. Docker Compose runs the MongoDB service with a persistent named volume.

## 👩‍💻 Project Purpose

This project was developed to gain practical experience in full-stack application development and DevOps practices, including containerization, database integration, CI/CD, and cloud deployment.

## 📌 Project Status

Development and Docker-based testing completed. GitHub Actions CI/CD and AWS EC2 deployment are part of the deployment workflow.
