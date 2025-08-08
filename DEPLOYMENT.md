# Deployment Guide

## Deploy to Vercel

### Prerequisites
- Node.js 18+ installed locally
- Git repository (push your code to GitHub first)
- Vercel account (free at vercel.com)

### Step 1: Prepare for Vercel Deployment

1. Create a `vercel.json` file in your project root:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "server/index.ts",
      "use": "@vercel/node"
    },
    {
      "src": "client/**/*",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "client/dist"
      }
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "server/index.ts"
    },
    {
      "src": "/uploads/(.*)",
      "dest": "uploads/$1"
    },
    {
      "src": "/(.*)",
      "dest": "client/dist/$1"
    }
  ]
}
```

2. Update your `package.json` to include Vercel build scripts:
```json
{
  "scripts": {
    "build": "npm run build:client && npm run build:server",
    "build:client": "cd client && npm run build",
    "build:server": "tsc server/index.ts --outDir dist",
    "vercel-build": "npm run build:client"
  }
}
```

### Step 2: Deploy to Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy from your project directory:
```bash
vercel --prod
```

### Step 3: Configure Environment Variables on Vercel

1. Go to your Vercel dashboard
2. Select your project
3. Go to Settings → Environment Variables
4. Add these variables:
   - `NODE_ENV`: `production`
   - `DATABASE_URL`: Your PostgreSQL connection string (if using database)

### Important Notes for Vercel:
- File uploads will be temporary (Vercel is stateless)
- Consider using Cloudinary or AWS S3 for persistent file storage
- PDFs will be generated in memory and downloaded directly
- For persistent storage, consider using Vercel's Edge Config or external storage

---

## Local Development Setup

### Prerequisites
- Node.js 18+ installed
- Git installed

### Step 1: Clone and Install

```bash
# Clone your repository
git clone <your-repo-url>
cd marriage-biodata-generator

# Install dependencies
npm install
```

### Step 2: Environment Setup

Create a `.env` file in your project root:
```env
NODE_ENV=development
PORT=5000
DATABASE_URL=your_postgresql_connection_string_here
```

### Step 3: Create Required Directories

```bash
mkdir -p uploads pdfs
```

### Step 4: Database Setup (Optional)

If you want to use PostgreSQL instead of in-memory storage:

1. Install PostgreSQL locally
2. Create a new database
3. Update the `DATABASE_URL` in your `.env` file
4. Run migrations:
```bash
npm run db:migrate
```

### Step 5: Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5000`

### Local Development Features:
- Hot reloading for both client and server
- File uploads saved to local `uploads/` directory
- PDFs saved to local `pdfs/` directory
- In-memory storage (or PostgreSQL if configured)

---

## Production Considerations

### File Storage
- **Vercel**: Use Cloudinary, AWS S3, or similar service
- **Local**: Files stored in local directories

### Database
- **Recommended**: PostgreSQL (Neon, Supabase, or local)
- **Current**: In-memory storage (data lost on restart)

### PDF Generation
- Uses jsPDF library for client-side compatible PDFs
- Generated server-side with proper formatting
- Includes professional layouts and styling

### Security
- File upload validation (size, type)
- Input sanitization with Zod schemas
- CORS configuration for production

---

## Troubleshooting

### Common Issues:

1. **PDF Generation Fails**
   - Ensure jsPDF is properly installed: `npm install jspdf`
   - Check server logs for specific errors

2. **File Upload Errors**
   - Verify `uploads/` directory exists and is writable
   - Check file size limits (5MB default)

3. **Build Errors on Vercel**
   - Ensure all dependencies are in `package.json`
   - Check TypeScript compilation errors

4. **Database Connection Issues**
   - Verify DATABASE_URL format
   - Ensure database is accessible from your deployment environment

### Getting Help:
- Check server console logs for detailed error messages
- Verify all environment variables are set correctly
- Test API endpoints individually using tools like Postman