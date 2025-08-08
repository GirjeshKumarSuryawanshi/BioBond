# Marriage Bio Data Generator

A full-stack web application for creating professional marriage biodata with image upload, PDF export, and social sharing capabilities.

## Features

- **Multi-step Form**: Personal, Educational, Family, and Photo details
- **Live Preview**: Real-time preview while filling the form
- **Template Selection**: Choose from 3 professional templates (Classic, Elegant, Modern)
- **Photo Upload**: Upload profile photos with validation
- **PDF Generation**: Generate professional PDFs with proper formatting
- **Social Sharing**: Share via WhatsApp, Facebook, Instagram, and Email
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui
- **Backend**: Node.js, Express, TypeScript
- **PDF Generation**: jsPDF
- **File Upload**: Multer
- **Database**: In-memory storage (PostgreSQL ready)
- **Validation**: Zod schemas

## Quick Start (Local Development)

### Prerequisites
- Node.js 18+ installed
- Git installed

### Setup Instructions

1. **Clone and Install Dependencies**
   ```bash
   git clone <your-repo-url>
   cd marriage-biodata-generator
   npm install
   ```

2. **Create Required Directories**
   ```bash
   mkdir -p uploads pdfs
   ```

3. **Environment Setup** (Optional)
   Create `.env` file:
   ```env
   NODE_ENV=development
   PORT=5000
   DATABASE_URL=your_postgresql_url_here
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

5. **Open Browser**
   Visit `http://localhost:5000`

## Deployment to Vercel

### Method 1: Vercel CLI (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel --prod
   ```

### Method 2: GitHub Integration

1. **Push Code to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Deploy automatically

### Environment Variables for Vercel

Set these in your Vercel dashboard (Settings → Environment Variables):

- `NODE_ENV`: `production`
- `DATABASE_URL`: Your PostgreSQL connection string (optional)

## Deployment to Other Platforms

### Heroku
1. Create `Procfile`:
   ```
   web: npm run start
   ```

2. Deploy:
   ```bash
   git add .
   git commit -m "Deploy to Heroku"
   git push heroku main
   ```

### Railway
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set start command: `npm run start`

### DigitalOcean App Platform
1. Connect your GitHub repository
2. Configure build settings:
   - Build Command: `npm run build`
   - Run Command: `npm run start`

## Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/         # Page components
│   │   ├── lib/           # Utility functions
│   │   └── types/         # TypeScript types
├── server/                # Express backend
│   ├── index.ts           # Server entry point
│   ├── routes.ts          # API routes
│   ├── storage.ts         # Data storage
│   └── pdf-service.ts     # PDF generation
├── shared/                # Shared types and schemas
├── uploads/               # Uploaded images (local)
├── pdfs/                 # Generated PDFs (local)
└── vercel.json           # Vercel configuration
```

## API Endpoints

- `POST /api/biodata` - Save biodata
- `GET /api/biodata/:id` - Get biodata by ID
- `PUT /api/biodata/:id` - Update biodata
- `POST /api/upload` - Upload photo
- `POST /api/generate-pdf` - Generate PDF
- `GET /api/download-pdf/:id` - Download PDF

## Configuration Files

### vercel.json
Already configured for Vercel deployment with proper routes and builds.

### package.json Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server

## Database Setup (Optional)

### Using PostgreSQL

1. **Install PostgreSQL** locally or use a cloud service:
   - [Neon](https://neon.tech) (Recommended)
   - [Supabase](https://supabase.com)
   - [Railway](https://railway.app)

2. **Update Environment Variables**
   ```env
   DATABASE_URL=postgresql://user:password@host:port/database
   ```

3. **Run Migrations**
   ```bash
   npm run db:push
   ```

## Troubleshooting

### Common Issues

1. **PDF Generation Fails**
   - Ensure jsPDF is installed: `npm install jspdf`
   - Check server console for errors

2. **File Upload Issues**
   - Verify `uploads/` directory exists
   - Check file permissions
   - Ensure file size is under 5MB

3. **Build Errors**
   - Clear node_modules: `rm -rf node_modules && npm install`
   - Check TypeScript errors: `npm run check`

4. **Port Issues**
   - Change port in server/index.ts if 5000 is taken
   - Or set PORT environment variable

### Development Tips

- Check browser console for frontend errors
- Check terminal/server logs for backend errors
- Use browser dev tools to inspect network requests
- Test API endpoints using Postman or similar tools

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.