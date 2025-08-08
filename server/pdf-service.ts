import jsPDF from 'jspdf';
import { Biodata } from '@shared/schema';
import fs from 'fs';
import path from 'path';

export class PDFService {
  static async generateBiodataPDF(biodata: Biodata): Promise<Buffer> {
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    
    // Set initial position
    let yPosition = 20;
    const leftMargin = 20;
    const rightMargin = pageWidth - 20;
    
    // Helper function to add text with word wrap
    const addText = (text: string, fontSize: number = 10, fontStyle: 'normal' | 'bold' = 'normal') => {
      pdf.setFontSize(fontSize);
      pdf.setFont('helvetica', fontStyle);
      const splitText = pdf.splitTextToSize(text, rightMargin - leftMargin);
      pdf.text(splitText, leftMargin, yPosition);
      yPosition += (splitText.length * fontSize * 0.35) + 5;
    };
    
    // Helper function to add section header
    const addSectionHeader = (title: string) => {
      yPosition += 10;
      pdf.setFillColor(66, 139, 202); // Blue color
      pdf.rect(leftMargin, yPosition - 8, rightMargin - leftMargin, 10, 'F');
      pdf.setTextColor(255, 255, 255);
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.text(title, leftMargin + 5, yPosition - 1);
      pdf.setTextColor(0, 0, 0);
      yPosition += 15;
    };
    
    // Title
    pdf.setFontSize(20);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(66, 139, 202);
    const title = 'MARRIAGE BIODATA';
    const titleWidth = pdf.getTextWidth(title);
    pdf.text(title, (pageWidth - titleWidth) / 2, yPosition);
    yPosition += 20;
    
    // Profile Photo placeholder (if photoUrl exists)
    if (biodata.photoUrl) {
      pdf.setDrawColor(200, 200, 200);
      pdf.rect((pageWidth - 40) / 2, yPosition, 40, 50);
      pdf.setFontSize(8);
      pdf.setTextColor(150, 150, 150);
      pdf.text('Photo', (pageWidth - 10) / 2, yPosition + 25);
      pdf.setTextColor(0, 0, 0);
      yPosition += 60;
    }
    
    // Name (centered)
    if (biodata.fullName) {
      pdf.setFontSize(18);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(66, 139, 202);
      const nameWidth = pdf.getTextWidth(biodata.fullName);
      pdf.text(biodata.fullName, (pageWidth - nameWidth) / 2, yPosition);
      yPosition += 20;
    }
    
    // Personal Details Section
    addSectionHeader('PERSONAL DETAILS');
    
    const personalDetails = [
      { label: 'Date of Birth', value: biodata.dateOfBirth ? new Date(biodata.dateOfBirth).toLocaleDateString() : '' },
      { label: 'Gender', value: biodata.gender ? biodata.gender.charAt(0).toUpperCase() + biodata.gender.slice(1) : '' },
      { label: 'Height', value: biodata.height || '' },
      { label: 'Blood Group', value: biodata.bloodGroup || '' },
      { label: 'Religion', value: biodata.religion || '' },
      { label: 'Caste', value: biodata.caste || '' },
      { label: 'Subcaste', value: biodata.subcaste || '' },
      { label: 'Mother Tongue', value: biodata.motherTongue || '' },
      { label: 'Marital Status', value: biodata.maritalStatus ? biodata.maritalStatus.charAt(0).toUpperCase() + biodata.maritalStatus.slice(1) : '' },
    ].filter(item => item.value);
    
    personalDetails.forEach(detail => {
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(10);
      pdf.text(`${detail.label}:`, leftMargin, yPosition);
      pdf.setFont('helvetica', 'normal');
      pdf.text(detail.value, leftMargin + 50, yPosition);
      yPosition += 6;
    });
    
    // Contact Information
    if (biodata.address || biodata.phone || biodata.email) {
      addSectionHeader('CONTACT INFORMATION');
      
      if (biodata.address) {
        pdf.setFont('helvetica', 'bold');
        pdf.text('Address:', leftMargin, yPosition);
        yPosition += 6;
        pdf.setFont('helvetica', 'normal');
        const addressLines = pdf.splitTextToSize(biodata.address, rightMargin - leftMargin - 20);
        pdf.text(addressLines, leftMargin + 20, yPosition);
        yPosition += addressLines.length * 6 + 5;
      }
      
      if (biodata.phone) {
        pdf.setFont('helvetica', 'bold');
        pdf.text('Phone:', leftMargin, yPosition);
        pdf.setFont('helvetica', 'normal');
        pdf.text(biodata.phone, leftMargin + 50, yPosition);
        yPosition += 6;
      }
      
      if (biodata.email) {
        pdf.setFont('helvetica', 'bold');
        pdf.text('Email:', leftMargin, yPosition);
        pdf.setFont('helvetica', 'normal');
        pdf.text(biodata.email, leftMargin + 50, yPosition);
        yPosition += 6;
      }
    }
    
    // Educational & Professional Details
    if (biodata.education || biodata.occupation || biodata.company || biodata.income) {
      addSectionHeader('EDUCATIONAL & PROFESSIONAL DETAILS');
      
      const professionalDetails = [
        { label: 'Education', value: biodata.education || '' },
        { label: 'Occupation', value: biodata.occupation || '' },
        { label: 'Company', value: biodata.company || '' },
        { label: 'Annual Income', value: biodata.income ? `₹${biodata.income} Lakhs` : '' },
      ].filter(item => item.value);
      
      professionalDetails.forEach(detail => {
        pdf.setFont('helvetica', 'bold');
        pdf.text(`${detail.label}:`, leftMargin, yPosition);
        pdf.setFont('helvetica', 'normal');
        pdf.text(detail.value, leftMargin + 50, yPosition);
        yPosition += 6;
      });
    }
    
    // Family Details
    if (biodata.fatherName || biodata.motherName || biodata.siblings) {
      addSectionHeader('FAMILY DETAILS');
      
      const familyDetails = [
        { label: 'Father\'s Name', value: biodata.fatherName || '' },
        { label: 'Father\'s Occupation', value: biodata.fatherOccupation || '' },
        { label: 'Mother\'s Name', value: biodata.motherName || '' },
        { label: 'Mother\'s Occupation', value: biodata.motherOccupation || '' },
      ].filter(item => item.value);
      
      familyDetails.forEach(detail => {
        pdf.setFont('helvetica', 'bold');
        pdf.text(`${detail.label}:`, leftMargin, yPosition);
        pdf.setFont('helvetica', 'normal');
        pdf.text(detail.value, leftMargin + 50, yPosition);
        yPosition += 6;
      });
      
      if (biodata.siblings) {
        pdf.setFont('helvetica', 'bold');
        pdf.text('Siblings:', leftMargin, yPosition);
        yPosition += 6;
        pdf.setFont('helvetica', 'normal');
        const siblingsLines = pdf.splitTextToSize(biodata.siblings, rightMargin - leftMargin - 20);
        pdf.text(siblingsLines, leftMargin + 20, yPosition);
        yPosition += siblingsLines.length * 6 + 5;
      }
    }
    
    // Lifestyle & Preferences
    if (biodata.hobbies || biodata.expectations) {
      addSectionHeader('LIFESTYLE & PREFERENCES');
      
      if (biodata.hobbies) {
        pdf.setFont('helvetica', 'bold');
        pdf.text('Hobbies & Interests:', leftMargin, yPosition);
        yPosition += 6;
        pdf.setFont('helvetica', 'normal');
        const hobbiesLines = pdf.splitTextToSize(biodata.hobbies, rightMargin - leftMargin - 20);
        pdf.text(hobbiesLines, leftMargin + 20, yPosition);
        yPosition += hobbiesLines.length * 6 + 10;
      }
      
      if (biodata.expectations) {
        pdf.setFont('helvetica', 'bold');
        pdf.text('Partner Expectations:', leftMargin, yPosition);
        yPosition += 6;
        pdf.setFont('helvetica', 'normal');
        const expectationsLines = pdf.splitTextToSize(biodata.expectations, rightMargin - leftMargin - 20);
        pdf.text(expectationsLines, leftMargin + 20, yPosition);
        yPosition += expectationsLines.length * 6 + 10;
      }
    }
    
    // Footer
    yPosition = pageHeight - 20;
    pdf.setFontSize(8);
    pdf.setTextColor(150, 150, 150);
    pdf.text('Generated by BiodataBuilder', leftMargin, yPosition);
    pdf.text(new Date().toLocaleDateString(), rightMargin - 30, yPosition);
    
    return Buffer.from(pdf.output('arraybuffer'));
  }
}