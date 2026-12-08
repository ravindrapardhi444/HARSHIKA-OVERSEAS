import { NextResponse } from "next/server";
import { getOrders } from "@/lib/db/store";
import { generateOrdersExcel } from "@/lib/excel";

export async function GET() {
  try {
    const orders = await getOrders();
    const excelBuffer = generateOrdersExcel(orders);

    return new NextResponse(excelBuffer as any, {
      status: 200,
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="Harshika_Overseas_Orders_${new Date().toISOString().split("T")[0]}.xlsx"`,
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || "Failed to export orders." },
      { status: 500 }
    );
  }
}
