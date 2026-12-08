import { NextResponse } from "next/server";
import { getInquiries, createInquiry } from "@/lib/db/store";
import {
  sendEmail,
  generateInquiryNotificationEmail,
  generateBuyerConfirmationEmail,
} from "@/lib/email";

export async function GET(req: Request) {
  try {
    const inquiries = await getInquiries();
    return NextResponse.json({ success: true, count: inquiries.length, data: inquiries });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || "Failed to fetch inquiries." },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Validate required fields
    const {
      fullName,
      companyName,
      email,
      phone,
      country,
      destinationPort,
      riceVariety,
      quantityMetricTons,
    } = body;

    if (
      !fullName ||
      !companyName ||
      !email ||
      !phone ||
      !country ||
      !destinationPort ||
      !riceVariety ||
      !quantityMetricTons
    ) {
      return NextResponse.json(
        { success: false, error: "Please fill in all required quotation fields." },
        { status: 400 }
      );
    }

    const inquiry = await createInquiry(body);

    // Trigger async email notifications
    try {
      const adminMail = generateInquiryNotificationEmail(inquiry);
      sendEmail({
        to: process.env.NOTIFICATION_EMAIL || "harshikaoversas02@gmail.com",
        subject: adminMail.subject,
        html: adminMail.html,
      }).catch((e) => console.warn("Admin email fail:", e));

      const buyerMail = generateBuyerConfirmationEmail(inquiry);
      sendEmail({
        to: inquiry.email,
        subject: buyerMail.subject,
        html: buyerMail.html,
      }).catch((e) => console.warn("Buyer confirmation email fail:", e));
    } catch (mailErr) {
      console.warn("Mail dispatch error:", mailErr);
    }

    return NextResponse.json(
      { success: true, message: "Inquiry generated successfully.", data: inquiry },
      { status: 201 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || "Failed to submit quote inquiry." },
      { status: 500 }
    );
  }
}
