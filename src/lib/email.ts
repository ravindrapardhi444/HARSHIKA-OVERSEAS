import nodemailer from "nodemailer";
import { COMPANY_DATA } from "./constants/company";

const SMTP_HOST = process.env.SMTP_HOST || "smtp.gmail.com";
const SMTP_PORT = parseInt(process.env.SMTP_PORT || "587");
const SMTP_USER = process.env.SMTP_USER || "";
const SMTP_PASS = process.env.SMTP_PASS || "";
const SMTP_FROM = process.env.SMTP_FROM || `"${COMPANY_DATA.brandName}" <harshikaoversas02@gmail.com>`;

export async function sendEmail({
  to,
  subject,
  html,
}: {
  to: string;
  subject: string;
  html: string;
}): Promise<boolean> {
  if (!SMTP_USER || !SMTP_PASS) {
    console.info(`[MOCK EMAIL SENT] To: ${to} | Subject: ${subject}`);
    return true;
  }

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: SMTP_PORT === 465,
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: SMTP_FROM,
      to,
      subject,
      html,
    });
    return true;
  } catch (error) {
    console.warn("Nodemailer error:", error);
    return false;
  }
}

export function generateInquiryNotificationEmail(inquiry: any): { subject: string; html: string } {
  const subject = `[NEW INQUIRY ${inquiry.inquiryId}] ${inquiry.riceVariety} - ${inquiry.quantityMetricTons} MT (${inquiry.country})`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #1e293b; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
      <div style="background-color: #064e3b; color: #ffffff; padding: 20px; text-align: center;">
        <h1 style="margin: 0; font-size: 22px; letter-spacing: 1px;">${COMPANY_DATA.brandName}</h1>
        <p style="margin: 4px 0 0; font-size: 13px; opacity: 0.9;">Export Trade Notification Engine</p>
      </div>
      <div style="padding: 24px;">
        <h2 style="color: #064e3b; font-size: 18px; margin-top: 0;">New Trade Inquiry Received: ${inquiry.inquiryId}</h2>
        <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
          <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold;">Buyer Name:</td><td>${inquiry.fullName}</td></tr>
          <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold;">Company:</td><td>${inquiry.companyName}</td></tr>
          <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold;">Email:</td><td>${inquiry.email}</td></tr>
          <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold;">Phone / WhatsApp:</td><td>${inquiry.phone}</td></tr>
          <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold;">Destination Country:</td><td>${inquiry.country}</td></tr>
          <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold;">Destination Port:</td><td>${inquiry.destinationPort}</td></tr>
          <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold;">Rice Variety:</td><td><strong>${inquiry.riceVariety}</strong></td></tr>
          <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold;">Order Volume:</td><td><strong>${inquiry.quantityMetricTons} MT</strong></td></tr>
          <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold;">Incoterm:</td><td>${inquiry.incoterm}</td></tr>
          <tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold;">Packaging:</td><td>${inquiry.packagingType}</td></tr>
          ${inquiry.targetPricePerTonUSD ? `<tr style="border-bottom: 1px solid #f1f5f9;"><td style="padding: 8px 0; font-weight: bold;">Target Price:</td><td>$${inquiry.targetPricePerTonUSD}/MT</td></tr>` : ""}
          ${inquiry.specialInstructions ? `<tr><td style="padding: 8px 0; font-weight: bold;">Instructions:</td><td>${inquiry.specialInstructions}</td></tr>` : ""}
        </table>
      </div>
    </div>
  `;
  return { subject, html };
}

export function generateBuyerConfirmationEmail(inquiry: any): { subject: string; html: string } {
  const subject = `Trade Quotation Request Received - Ref: ${inquiry.inquiryId} | ${COMPANY_DATA.brandName}`;
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #1e293b; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
      <div style="background-color: #064e3b; color: #ffffff; padding: 24px; text-align: center;">
        <h1 style="margin: 0; font-size: 24px;">${COMPANY_DATA.brandName}</h1>
        <p style="margin: 6px 0 0; font-size: 14px; opacity: 0.9;">Export Trade Desk</p>
      </div>
      <div style="padding: 24px; line-height: 1.6;">
        <p>Dear <strong>${inquiry.fullName}</strong>,</p>
        <p>Thank you for submitting your quote request to <strong>${COMPANY_DATA.brandName}</strong> (Legal Entity: ${COMPANY_DATA.legalName}).</p>
        <p>Your inquiry reference number is: <strong style="color: #064e3b; font-size: 16px;">${inquiry.inquiryId}</strong></p>
        <div style="background-color: #f8fafc; padding: 16px; border-radius: 6px; margin: 20px 0;">
          <h4 style="margin: 0 0 10px; color: #064e3b;">Inquiry Summary:</h4>
          <ul style="margin: 0; padding-left: 20px;">
            <li><strong>Rice Variety:</strong> ${inquiry.riceVariety}</li>
            <li><strong>Quantity:</strong> ${inquiry.quantityMetricTons} MT</li>
            <li><strong>Incoterm:</strong> ${inquiry.incoterm} (${inquiry.destinationPort})</li>
            <li><strong>Packaging:</strong> ${inquiry.packagingType}</li>
          </ul>
        </div>
        <p>Our export desk is calculating freight rates and CIF pricing. You will receive an official Proforma Quote within 24 business hours.</p>
        <p>For urgent inquiries or fast track negotiation, feel free to message our export director directly on WhatsApp: <a href="https://wa.me/${COMPANY_DATA.contact.whatsappRaw}" style="color: #059669; font-weight: bold;">${COMPANY_DATA.contact.whatsapp}</a></p>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
        <p style="font-size: 12px; color: #64748b; margin: 0;">
          <strong>${COMPANY_DATA.legalName}</strong><br/>
          ${COMPANY_DATA.officeAddress.fullFormatted}<br/>
          Email: ${COMPANY_DATA.contact.email} | WhatsApp: ${COMPANY_DATA.contact.whatsapp}
        </p>
      </div>
    </div>
  `;
  return { subject, html };
}
