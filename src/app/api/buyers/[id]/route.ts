import { NextResponse } from "next/server";
import { updateBuyer } from "@/lib/db/store";

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const buyerId = params.id;
    const body = await req.json();

    const updated = await updateBuyer(buyerId, body);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Buyer not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Buyer updated successfully.",
      data: updated,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || "Failed to update buyer." },
      { status: 500 }
    );
  }
}
