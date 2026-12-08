import { NextResponse } from "next/server";
import { updateInquiry } from "@/lib/db/store";

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const inquiryId = params.id;
    const body = await req.json();

    const updated = await updateInquiry(inquiryId, body);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Inquiry not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Inquiry updated successfully.",
      data: updated,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || "Failed to update inquiry." },
      { status: 500 }
    );
  }
}
