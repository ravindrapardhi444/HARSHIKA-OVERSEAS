import { NextResponse } from "next/server";
import { getBuyers, createBuyer } from "@/lib/db/store";

export async function GET() {
  try {
    const buyers = await getBuyers();
    return NextResponse.json({ success: true, count: buyers.length, data: buyers });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || "Failed to fetch buyers." },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const buyer = await createBuyer(body);
    return NextResponse.json(
      { success: true, message: "Buyer record created.", data: buyer },
      { status: 201 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || "Failed to create buyer." },
      { status: 500 }
    );
  }
}
