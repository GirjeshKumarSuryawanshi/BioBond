import type { Express, Request } from "express";
import express from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBiodataSchema } from "@shared/schema";
import { z } from "zod";
import multer from "multer";
import path from "path";
import fs from "fs";
import { PDFService } from "./pdf-service";

interface MulterRequest extends Request {
  file?: Express.Multer.File;
}

// Configure multer for file uploads
const upload = multer({
  dest: 'uploads/',
  fileFilter: (req: any, file: any, cb: any) => {
    const allowedTypes = /jpeg|jpg|png/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only .png, .jpg and .jpeg format allowed!'));
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Serve static uploads
  app.use('/uploads', express.static('uploads'));
  
  // Save biodata
  app.post("/api/biodata", async (req, res) => {
    try {
      const validatedData = insertBiodataSchema.parse(req.body);
      const biodata = await storage.createBiodata(validatedData);
      res.json(biodata);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Validation error", errors: error.errors });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  // Get biodata by ID
  app.get("/api/biodata/:id", async (req, res) => {
    try {
      const biodata = await storage.getBiodata(req.params.id);
      if (!biodata) {
        res.status(404).json({ message: "Biodata not found" });
        return;
      }
      res.json(biodata);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Update biodata
  app.put("/api/biodata/:id", async (req, res) => {
    try {
      const updateData = insertBiodataSchema.partial().parse(req.body);
      const biodata = await storage.updateBiodata(req.params.id, updateData);
      if (!biodata) {
        res.status(404).json({ message: "Biodata not found" });
        return;
      }
      res.json(biodata);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Validation error", errors: error.errors });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  // Upload image
  app.post("/api/upload", upload.single('photo'), async (req: MulterRequest, res) => {
    try {
      if (!req.file) {
        res.status(400).json({ message: "No file uploaded" });
        return;
      }
      
      // In a real application, you would upload to cloud storage like Cloudinary
      // For now, we'll return a placeholder URL
      const photoUrl = `/uploads/${req.file.filename}`;
      
      res.json({ photoUrl });
    } catch (error) {
      res.status(500).json({ message: "Upload failed" });
    }
  });

  // Generate PDF
  app.post("/api/generate-pdf", async (req, res) => {
    try {
      const { biodataId } = req.body;
      
      const biodata = await storage.getBiodata(biodataId);
      if (!biodata) {
        res.status(404).json({ message: "Biodata not found" });
        return;
      }

      // Generate actual PDF using PDFService
      const pdfBuffer = await PDFService.generateBiodataPDF(biodata);
      
      // Save PDF to temporary location
      const pdfDir = path.join(process.cwd(), 'pdfs');
      if (!fs.existsSync(pdfDir)) {
        fs.mkdirSync(pdfDir, { recursive: true });
      }
      
      const pdfPath = path.join(pdfDir, `${biodataId}.pdf`);
      fs.writeFileSync(pdfPath, pdfBuffer);
      
      const pdfUrl = `/api/download-pdf/${biodataId}`;
      
      res.json({ 
        success: true, 
        pdfUrl,
        message: "PDF generated successfully" 
      });
    } catch (error) {
      console.error("PDF generation error:", error);
      res.status(500).json({ message: "PDF generation failed" });
    }
  });

  // Download PDF
  app.get("/api/download-pdf/:id", async (req, res) => {
    try {
      const biodata = await storage.getBiodata(req.params.id);
      if (!biodata) {
        res.status(404).json({ message: "Biodata not found" });
        return;
      }

      const pdfPath = path.join(process.cwd(), 'pdfs', `${req.params.id}.pdf`);
      
      if (!fs.existsSync(pdfPath)) {
        res.status(404).json({ message: "PDF not found" });
        return;
      }

      // Return the actual PDF file
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="biodata-${biodata.fullName || 'profile'}.pdf"`);
      
      const pdfBuffer = fs.readFileSync(pdfPath);
      res.send(pdfBuffer);
    } catch (error) {
      console.error("PDF download error:", error);
      res.status(500).json({ message: "Download failed" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
