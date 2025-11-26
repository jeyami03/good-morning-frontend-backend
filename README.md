# Good Morning ☀️

A full-stack application for managing form submissions with a modern React frontend and NestJS backend.

## Description

Good Morning is a submission management system that allows users to:
- Create new submissions with full name, phone number, and email address
- View all submissions in a table format
- Update existing submissions
- Delete submissions with confirmation
- Form validation using react-hook-form
- Toast notifications for user feedback
- Modern UI with centered layout

## Tech Stack

### Backend
- **NestJS** - Progressive Node.js framework
- **Prisma 7** - Next-generation ORM with PostgreSQL adapter
- **PostgreSQL** - Database
- **TypeScript** - Type-safe development
- **Swagger** - API documentation

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **React Hook Form** - Form management and validation
- **Axios** - HTTP client
- **React Toastify** - Toast notifications

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher)
- PostgreSQL database
- Git

## Backend Setup

### 1. Install Global Dependencies

```bash
npm i -g @nestjs/cli
npm install -g pnpm
pnpm --version
npm install -g prisma
```

### 2. Navigate to Backend Directory

```bash
cd good-morning-backend
```

### 3. Install Dependencies

```bash
pnpm install
```

### 4. Environment Variables

Create a `.env` file in the `good-morning-backend` directory:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/database_name"
```

Replace `username`, `password`, and `database_name` with your PostgreSQL credentials.

### 5. Generate Prisma Client

```bash
pnpm prisma generate
```

or

```bash
npx prisma generate
```

### 6. Push Database Schema

```bash
pnpm prisma db push
```

or

```bash
npx prisma db push
```

### 7. Start Development Server

```bash
pnpm start:dev
```

The backend server will run on `http://localhost:3000`
- API: `http://localhost:3000/api/submission`
- Swagger UI: `http://localhost:3000/api/docs`

## Frontend Setup

### 1. Navigate to Frontend Directory

```bash
cd good-morning-frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env` file in the `good-morning-frontend` directory:

```env
VITE_API_URL=http://localhost:3000
```

### 4. Start Development Server

```bash
npm run dev
```

The frontend will run on `http://localhost:5173` (or the next available port)

## API Endpoints

- `GET /api/submission` - Get all submissions
- `GET /api/submission/:id` - Get submission by ID
- `POST /api/submission` - Create new submission
- `PUT /api/submission/:id` - Update submission
- `DELETE /api/submission/:id` - Delete submission

## Features

- ✅ CRUD operations for submissions
- ✅ Form validation with error messages
- ✅ Toast notifications for success/error feedback
- ✅ Delete confirmation modal
- ✅ Responsive design
- ✅ API documentation with Swagger
- ✅ Type-safe backend with TypeScript
- ✅ Modern Prisma 7 with PostgreSQL adapter

## Development

### Backend Commands

```bash
pnpm start:dev    # Start development server
pnpm build        # Build for production
pnpm start:prod   # Start production server
pnpm test         # Run tests
pnpm lint         # Lint code
```

### Frontend Commands

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # Lint code
```

