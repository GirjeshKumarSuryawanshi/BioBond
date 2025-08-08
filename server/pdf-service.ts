import PDFDocument from 'pdfkit';
import { Biodata } from '@shared/schema';
import fs from 'fs';
import path from 'path';

export class PDFService {
  static async generateBiodataPDF(biodata: Biodata): Promise<Buffer> {
    return new Promise((resolve, reject) => {
      try {
        const pdf = new PDFDocument({ 
          size: 'A4',
          margins: { top: 50, bottom: 50, left: 50, right: 50 }
        });
        
        const chunks: Buffer[] = [];
        
        pdf.on('data', (chunk) => chunks.push(chunk));
        pdf.on('end', () => resolve(Buffer.concat(chunks)));
        pdf.on('error', reject);
        
        let yPosition = 80;
        
        // Helper function to add section header
        const addSectionHeader = (title: string) => {
          if (yPosition > 700) {
            pdf.addPage();
            yPosition = 80;
          }
          
          yPosition += 20;
          pdf.rect(50, yPosition - 15, 495, 25)
             .fill('#428bca');
          
          pdf.fillColor('white')
             .fontSize(12)
             .font('Helvetica-Bold')
             .text(title, 60, yPosition - 8);
          
          pdf.fillColor('black');
          yPosition += 30;
        };
        
        // Helper function to add field
        const addField = (label: string, value: string) => {
          if (!value) return;
          if (yPosition > 720) {
            pdf.addPage();
            yPosition = 80;
          }
          
          pdf.fontSize(10)
             .font('Helvetica-Bold')
             .text(label + ':', 70, yPosition);
             
          pdf.font('Helvetica')
             .text(value, 200, yPosition, { width: 300 });
             
          yPosition += 20;
        };
        
        // Title
        pdf.fontSize(24)
           .font('Helvetica-Bold')
           .fillColor('#428bca')
           .text('MARRIAGE BIODATA', 0, yPosition, { 
             align: 'center', 
             width: 595 
           });
        yPosition += 50;
        
        // Name (centered and larger)
        if (biodata.fullName) {
          pdf.fontSize(20)
             .font('Helvetica-Bold')
             .fillColor('#428bca')
             .text(biodata.fullName, 0, yPosition, { 
               align: 'center', 
               width: 595 
             });
          yPosition += 40;
        }
        
        // Photo placeholder
        if (biodata.photoUrl) {
          pdf.rect(250, yPosition, 100, 120)
             .stroke('#cccccc');
          pdf.fontSize(8)
             .fillColor('#999999')
             .text('Photo', 295, yPosition + 55);
          yPosition += 140;
        }
        
        // Personal Details Section
        addSectionHeader('PERSONAL DETAILS');
        
        if (biodata.dateOfBirth) {
          const age = new Date().getFullYear() - new Date(biodata.dateOfBirth).getFullYear();
          addField('Date of Birth', new Date(biodata.dateOfBirth).toLocaleDateString() + ` (${age} years)`);
        }
        
        addField('Gender', biodata.gender ? biodata.gender.charAt(0).toUpperCase() + biodata.gender.slice(1) : '');
        addField('Height', biodata.height || '');
        addField('Blood Group', biodata.bloodGroup || '');
        addField('Religion', biodata.religion || '');
        addField('Caste', biodata.caste || '');
        addField('Subcaste', biodata.subcaste || '');
        addField('Mother Tongue', biodata.motherTongue || '');
        addField('Marital Status', biodata.maritalStatus ? biodata.maritalStatus.charAt(0).toUpperCase() + biodata.maritalStatus.slice(1) : '');
        
        // Contact Information
        if (biodata.address || biodata.phone || biodata.email) {
          addSectionHeader('CONTACT INFORMATION');
          
          if (biodata.address) {
            addField('Address', biodata.address);
          }
          addField('Phone', biodata.phone || '');
          addField('Email', biodata.email || '');
        }
        
        // Educational & Professional Details
        if (biodata.education || biodata.occupation || biodata.company || biodata.income) {
          addSectionHeader('EDUCATIONAL & PROFESSIONAL DETAILS');
          
          addField('Education', biodata.education || '');
          addField('Occupation', biodata.occupation || '');
          addField('Company', biodata.company || '');
          addField('Annual Income', biodata.income ? `₹${biodata.income} Lakhs` : '');
        }
        
        // Family Details
        if (biodata.fatherName || biodata.motherName || biodata.siblings) {
          addSectionHeader('FAMILY DETAILS');
          
          addField('Father\'s Name', biodata.fatherName || '');
          addField('Father\'s Occupation', biodata.fatherOccupation || '');
          addField('Mother\'s Name', biodata.motherName || '');
          addField('Mother\'s Occupation', biodata.motherOccupation || '');
          
          if (biodata.siblings) {
            if (yPosition > 720) {
              pdf.addPage();
              yPosition = 80;
            }
            
            pdf.fontSize(10)
               .font('Helvetica-Bold')
               .text('Siblings:', 70, yPosition);
               
            yPosition += 15;
            
            pdf.font('Helvetica')
               .text(biodata.siblings, 90, yPosition, { width: 400 });
               
            yPosition += 40;
          }
        }
        
        // Lifestyle & Preferences
        if (biodata.hobbies || biodata.expectations) {
          addSectionHeader('LIFESTYLE & PREFERENCES');
          
          if (biodata.hobbies) {
            if (yPosition > 720) {
              pdf.addPage();
              yPosition = 80;
            }
            
            pdf.fontSize(10)
               .font('Helvetica-Bold')
               .text('Hobbies & Interests:', 70, yPosition);
               
            yPosition += 15;
            
            pdf.font('Helvetica')
               .text(biodata.hobbies, 90, yPosition, { width: 400 });
               
            yPosition += 40;
          }
          
          if (biodata.expectations) {
            if (yPosition > 720) {
              pdf.addPage();
              yPosition = 80;
            }
            
            pdf.fontSize(10)
               .font('Helvetica-Bold')
               .text('Partner Expectations:', 70, yPosition);
               
            yPosition += 15;
            
            pdf.font('Helvetica')
               .text(biodata.expectations, 90, yPosition, { width: 400 });
               
            yPosition += 40;
          }
        }
        
        // Footer
        const footerY = 792 - 30; // Near bottom of page
        pdf.fontSize(8)
           .fillColor('#999999')
           .text('Generated by BiodataBuilder', 70, footerY)
           .text(new Date().toLocaleDateString(), 450, footerY);
        
        pdf.end();
        
      } catch (error) {
        reject(error);
      }
    });
  }
}