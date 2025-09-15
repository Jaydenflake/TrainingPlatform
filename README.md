# Manufacturing Engineering Training Platform

A comprehensive learning management system designed specifically for manufacturing engineering training, similar to Canvas or other LMS platforms.

## Features

- **User Management**: Support for students, instructors, and administrators
- **Course Management**: Create and manage courses with modules and lessons
- **Assignments & Assessments**: Create, submit, and grade assignments
- **Progress Tracking**: Monitor student progress and performance
- **File Management**: Upload and manage course materials
- **Discussion Forums**: Enable student-instructor interaction
- **Announcements**: Keep students informed with course updates

## Tech Stack

- **Frontend**: React with TypeScript, Tailwind CSS
- **Backend**: Node.js with Express, TypeScript
- **Database**: PostgreSQL
- **Authentication**: JWT-based authentication
- **File Storage**: Local file system

## Getting Started

1. **Install dependencies**:
   ```bash
   npm run install:all
   ```

2. **Set up database**:
   - Install PostgreSQL
   - Create a database named `manufacturing_training`
   - Run migrations (see backend/README.md)

3. **Configure environment**:
   - Copy `.env.example` to `.env` in backend directory
   - Update database credentials and other settings

4. **Start development servers**:
   ```bash
   npm run dev
   ```

This will start both frontend (http://localhost:3000) and backend (http://localhost:5000) servers.

## Project Structure

```
├── frontend/          # React frontend application
├── backend/           # Node.js backend API
├── database/          # Database schemas and migrations
├── uploads/           # File storage directory
├── docs/              # Documentation
└── package.json       # Root package.json for scripts
```

## License

MIT License