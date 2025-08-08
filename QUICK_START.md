# Quick Start Guide

## 🚀 Deploy to Vercel (5 minutes)

### Method 1: One-Click Deploy
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/marriage-biodata-generator)

### Method 2: Manual Deploy

1. **Fork/Clone this repository to your GitHub**

2. **Install Vercel CLI** (if not already installed)
   ```bash
   npm install -g vercel
   ```

3. **Login to Vercel**
   ```bash
   vercel login
   ```

4. **Deploy from your local repository**
   ```bash
   git clone https://github.com/yourusername/marriage-biodata-generator.git
   cd marriage-biodata-generator
   vercel --prod
   ```

5. **Done!** Your app is now live at the provided URL.

---

## 💻 Run Locally (2 minutes)

### Quick Setup

```bash
# Clone repository
git clone <your-repo-url>
cd marriage-biodata-generator

# Install dependencies
npm install

# Create required directories
mkdir -p uploads pdfs

# Start development server
npm run dev
```

Open `http://localhost:5000` in your browser.

### Environment Variables (Optional)

Create `.env` file:
```env
NODE_ENV=development
PORT=5000
DATABASE_URL=postgresql://user:pass@host:port/db  # Optional
```

---

## 🔧 Manual Build & Production

### Build for Production
```bash
# Build client and server
npm run build

# Start production server
npm run start
```

---

## 📦 Deploy to Other Platforms

### Railway
1. Connect your GitHub repository to Railway
2. Set build command: `npm run build`
3. Set start command: `npm run start`

### Heroku
1. Create `Procfile`:
   ```
   web: npm run start
   ```
2. Deploy:
   ```bash
   git add . && git commit -m "Deploy to Heroku"
   git push heroku main
   ```

### DigitalOcean App Platform
1. Connect GitHub repository
2. Build Command: `npm run build`  
3. Run Command: `npm run start`

---

## 🌍 Environment Variables for Production

Set these in your hosting platform:

| Variable | Value | Required |
|----------|--------|----------|
| `NODE_ENV` | `production` | Yes |
| `PORT` | `5000` (or auto) | Auto |
| `DATABASE_URL` | Your PostgreSQL URL | Optional |

---

## ✅ Features Ready

- ✅ Multi-step biodata form
- ✅ Photo upload & preview
- ✅ Live template preview
- ✅ Professional PDF generation
- ✅ Social media sharing
- ✅ Mobile responsive design
- ✅ Form validation
- ✅ Template selection (3 designs)

---

## 🔍 Troubleshooting

### PDF Not Generating?
- Check server logs for errors
- Ensure PDFKit is installed: `npm install pdfkit`

### Upload Issues?
- Verify `uploads/` directory exists
- Check file permissions
- Max file size: 5MB

### Build Errors?
- Clear cache: `rm -rf node_modules package-lock.json`
- Reinstall: `npm install`

---

## 📞 Need Help?

1. Check the server console logs
2. Open browser developer tools
3. Test API endpoints with Postman
4. Review the full documentation in `README.md`

---

## 🎯 Quick Test

1. Visit your app URL
2. Click "Get Started"
3. Fill out the form step by step
4. Upload a photo
5. Choose a template
6. Generate PDF
7. Share via social media

**Your Marriage Bio Data Generator is ready! 🎉**