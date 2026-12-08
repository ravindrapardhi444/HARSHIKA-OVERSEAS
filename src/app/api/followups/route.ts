import { NextResponse } from "next/server";
import { getFollowUps, createFollowUp, updateFollowUp } from "@/lib/db/store";

export async function GET() {
  try {
    const followups = await getFollowUps();
    return NextResponse.json({ success: true, count: followups.length, data: followups });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || "Failed to fetch follow-ups." },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const followup = await createFollowUp(body);
    return NextResponse.json(
      { success: true, message: "Follow-up reminder scheduled.", data: followup },
      { status: 201 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || "Failed to schedule follow-up." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { followUpId, ...updates } = body;
    const updated = await updateFollowUp(followUpId, updates);
    return NextResponse.json({ success: true, data: updated });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || "Failed to update follow-up." },
      { status: 500 }
    );
  }
}
