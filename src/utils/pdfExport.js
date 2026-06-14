/**
 * PDF export utility for ResumeForge.
 * Uses html2canvas + jsPDF to generate PDF from the preview element.
 */

import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { isProUser } from './license';

/**
 * Export the resume preview as a PDF file.
 * @param {HTMLElement} element - The DOM element to capture.
 * @param {string} fileName - The output file name.
 * @returns {Promise<void>}
 */
export async function exportPDF(element, fileName = 'resume.pdf') {
  if (!element) {
    console.error('No element provided for PDF export');
    return;
  }

  // Store original styles
  const originalOverflow = element.style.overflow;
  const originalHeight = element.style.height;

  try {
    // Expand element to full content for capture
    element.style.overflow = 'visible';
    element.style.height = 'auto';

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
    });

    // A4 dimensions in mm
    const pdfWidth = 210;
    const pdfHeight = 297;

    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * pdfWidth) / canvas.width;

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    // If content fits on one page
    if (imgHeight <= pdfHeight) {
      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);

      // Add watermark for free users
      if (!isProUser()) {
        pdf.setFontSize(7);
        pdf.setTextColor(180, 180, 180);
        pdf.text('ResumeForge', pdfWidth - 25, pdfHeight - 5);
      }
    } else {
      // Multi-page support
      let position = 0;
      const pageHeight = pdfHeight;
      let remainingHeight = imgHeight;

      while (remainingHeight > 0) {
        const imgData = canvas.toDataURL('image/png');
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);

        remainingHeight -= pageHeight;
        position -= pageHeight;

        if (remainingHeight > 0) {
          pdf.addPage();
        }
      }

      // Add watermark on last page for free users
      if (!isProUser()) {
        pdf.setFontSize(7);
        pdf.setTextColor(180, 180, 180);
        pdf.text('ResumeForge', pdfWidth - 25, pdfHeight - 5);
      }
    }

    pdf.save(fileName);
  } catch (err) {
    console.error('PDF export failed:', err);
    throw err;
  } finally {
    // Restore original styles
    element.style.overflow = originalOverflow;
    element.style.height = originalHeight;
  }
}
