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
- Git and GitHub
- GitHub Actions
- Linux (Amazon Linux 2023)
- AWS EC2
- AWS VPC and Security Groups

## 📁 Project Structure

```text
Christmas_Quiz_Arena_App/
├── .github/
│   └── workflows/
│       └── deploy.yml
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

1. Clone the repository:

```bash
git clone https://github.com/agnes282/Christmas_Quiz_Arena.git
```

2. Navigate to the project directory:

```bash
cd Christmas_Quiz_Arena
```

3. Start the application:

```bash
docker compose up -d --build
```

4. Open the application:

- **Frontend:** http://localhost:5174
- **Backend health check:** http://localhost:5001/api/health

### Stop the application

```bash
docker compose down
```

## 🗄️ Database

MongoDB is used to store player nicknames, quiz scores, and timestamps.

Docker Compose runs MongoDB as a separate service with a persistent named volume to preserve database data when containers are restarted.

The database is connected to the backend through an environment variable. Database credentials and other sensitive configuration values are not committed to the GitHub repository.

## 🐳 Dockerisation

The application uses separate Dockerfiles for the frontend and backend.

- `Dockerfile.frontend` builds and runs the React frontend using Vite.
- `Dockerfile.backend` builds and runs the Node.js and Express backend.
- `docker-compose.yml` manages the frontend, backend, and MongoDB containers.

The services communicate through Docker Compose networking.

### Useful Docker Commands

Check running containers:

```bash
docker compose ps
```

View application logs:

```bash
docker compose logs
```

Rebuild and restart services:

```bash
docker compose up -d --build
```

Stop services:

```bash
docker compose down
```

## ☁️ AWS EC2 Deployment

The application is deployed on an AWS EC2 instance running Amazon Linux 2023.

### Deployment Architecture

- AWS EC2 hosts the application.
- Docker runs the frontend, backend, and MongoDB containers.
- Docker Compose manages the application services.
- The frontend communicates with the backend through an API proxy.
- MongoDB stores quiz results using persistent Docker storage.
- AWS Security Groups control network access to the instance.

### Live Application

**Application URL:** http://YOUR_EC2_PUBLIC_IP

**Backend Health Check:** http://YOUR_EC2_PUBLIC_IP/api/health

Replace `YOUR_EC2_PUBLIC_IP` with the current public IPv4 address of your EC2 instance.

## ⚙️ CI/CD Using GitHub Actions

GitHub Actions automates the deployment process whenever code is pushed to the `main` branch.

The workflow is located at:

```text
.github/workflows/deploy.yml
```

### Deployment Workflow

1. A developer pushes code changes to the GitHub repository.
2. GitHub Actions automatically triggers the deployment workflow.
3. The workflow connects to the AWS EC2 instance using GitHub repository secrets.
4. EC2 pulls the latest source code from GitHub.
5. Docker Compose rebuilds the Docker images.
6. The updated application containers are started on EC2.

### GitHub Repository Secrets

The workflow uses the following repository secrets:

- `EC2_HOST` – Public IPv4 address of the EC2 instance.
- `EC2_USER` – EC2 login username.
- `EC2_SSH_KEY` – Private SSH key used for deployment.

Sensitive information is stored securely in GitHub repository secrets and is not included in the source code.

## 🧪 Testing and Verification

The deployment was verified through the following checks:

- Successfully accessed the application using the EC2 public IP address.
- Verified frontend-to-backend API communication.
- Checked the backend health endpoint.
- Confirmed MongoDB database connectivity.
- Verified running containers on EC2 using Docker commands.
- Confirmed successful GitHub Actions workflow execution.
- Tested automatic deployment by pushing a code change to GitHub and checking the updated live application.

## 👩‍💻 Project Purpose

This project was developed to gain practical experience in full-stack application development and DevOps practices, including containerisation, database integration, version control, continuous integration, continuous deployment, and cloud deployment.

## 📌 Project Status

- Full-stack application developed and tested.
- Frontend and backend containerised using Docker.
- MongoDB integrated with persistent storage.
- GitHub repository maintained with source code and configuration files.
- GitHub Actions CI/CD workflow configured and tested.
- Application successfully deployed on AWS EC2.
- Automatic deployment verified through a GitHub code push.
