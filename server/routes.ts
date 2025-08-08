import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBiodataSchema } from "@shared/schema";
import { z } from "zod";
import multer from "multer";
import path from "path";

// Configure multer for file uploads
const upload = multer({
  dest: 'uploads/',
  fileFilter: (req, file, cb) => {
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
  app.post("/api/upload", upload.single('photo'), async (req, res) => {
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

      // In a real application, you would generate actual PDF using libraries like PDFKit
      // For now, we'll return a success response with download URL
      const pdfUrl = `/api/download-pdf/${biodataId}`;
      
      res.json({ 
        success: true, 
        pdfUrl,
        message: "PDF generated successfully" 
      });
    } catch (error) {
      res.status(500).json({ message: "PDF generation failed" });
    }
  });

  // Download PDF (placeholder)
  app.get("/api/download-pdf/:id", async (req, res) => {
    try {
      const biodata = await storage.getBiodata(req.params.id);
      if (!biodata) {
        res.status(404).json({ message: "Biodata not found" });
        return;
      }

      // This would generate and return the actual PDF
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="biodata-${biodata.fullName}.pdf"`);
      res.send(Buffer.from("PDF content placeholder"));
    } catch (error) {
      res.status(500).json({ message: "Download failed" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
