import { NextResponse } from "next/server";
import { getBuyers } from "@/lib/db/store";
import { generateBuyersExcel } from "@/lib/excel";

export async function GET() {
  try {
    const buyers = await getBuyers();
    const excelBuffer = generateBuyersExcel(buyers);

    return new NextResponse(excelBuffer as any, {
      status: 200,
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="Harshika_Overseas_Buyers_${new Date().toISOString().split("T")[0]}.xlsx"`,
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || "Failed to export buyers." },
      { status: 500 }
    );
  }
}
