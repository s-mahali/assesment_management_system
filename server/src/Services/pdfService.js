// server/src/Services/pdfService.js
import puppeteer from 'puppeteer';
import fs from 'fs/promises';
import path from 'path';
import ejs from 'ejs';
import { getValueFromPath } from '../Utils/utils.js';
import { reportConfig } from '../Data/reportData.js';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Fix reports folder to be directly under src
const reportsDir = path.join(__dirname, '..', 'reports');
await fs.mkdir(reportsDir, { recursive: true }).catch(console.error);

class PdfService {
  static async generateReport(session_id, findReport) {
    const config = reportConfig[findReport.assessment_id];
    if (!config) {
      throw new Error(`No report configuration found for assessment type: ${findReport.assessment_id}`);
    }

    const processedData = [];
    for (const [sectionName, sectionConfig] of Object.entries(config.sections)) {
      const sectionFields = [];
      for (const fieldConfig of sectionConfig.fields) {
        const value = getValueFromPath(findReport, fieldConfig.path);

        let statusLabel = 'N/A';
        let statusColor = '';

        if (value !== undefined && value !== null) {
          for (const range of fieldConfig.classification) {
            const numValue = Number(value);
            if (!isNaN(numValue) && numValue >= range.range[0] && numValue <= range.range[1]) {
              statusLabel = range.label;
              statusColor = range.color;
              break;
            }
          }
        }

        sectionFields.push({
          label: fieldConfig.label,
          value: value !== undefined ? value : 'N/A',
          unit: fieldConfig.unit,
          statusLabel,
          statusColor
        });
      }

      processedData.push({ sectionName, fields: sectionFields });
    }

    // Fix template path to point to src/Templates
    const templatePath = path.join(__dirname, '..', 'Templates', `${config.templateName}.html`);
    try {
      await fs.access(templatePath);
    } catch (err) {
      throw new Error(`Template file not found: ${templatePath}. Make sure it exists under server/src/Templates/`);
    }

    const templateString = await fs.readFile(templatePath, 'utf-8');
    const htmlContent = ejs.render(templateString, {
      sessionId: findReport.session_id,
      assessmentId: findReport.assessment_id,
      generatedDate: new Date().toLocaleDateString(),
      processedData
    });

    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    await page.setContent(htmlContent, { waitUntil: 'networkidle0' });

    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: { top: '20mm', right: '20mm', bottom: '20mm', left: '20mm' }
    });

    await browser.close();

    // Save PDF in src/reports
    const pdfFileName = `report_${session_id}.pdf`;
    const pdfFilePath = path.join(reportsDir, pdfFileName);
    await fs.writeFile(pdfFilePath, pdfBuffer);

    console.log('✅ PDF generated successfully at:', pdfFilePath);

    return { pdfFilePath, pdfFileName };
  }
}

export default PdfService;
