import { NextResponse } from "next/server";
import { getInquiries } from "@/lib/db/store";
import { generateInquiriesExcel } from "@/lib/excel";

export async function GET() {
  try {
    const inquiries = await getInquiries();
    const excelBuffer = generateInquiriesExcel(inquiries);

    return new NextResponse(excelBuffer as any, {
      status: 200,
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="Harshika_Overseas_Inquiries_${new Date().toISOString().split("T")[0]}.xlsx"`,
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || "Failed to export inquiries." },
      { status: 500 }
    );
  }
}
