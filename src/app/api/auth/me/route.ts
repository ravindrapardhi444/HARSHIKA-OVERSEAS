import { NextResponse } from "next/server";
import { verifyJwtToken } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { success: false, error: "Unauthorized. Missing token." },
        { status: 401 }
      );
    }

    const token = authHeader.split(" ")[1];
    const decoded = verifyJwtToken(token);

    if (!decoded) {
      return NextResponse.json(
        { success: false, error: "Invalid or expired session token." },
        { status: 401 }
      );
    }

    return NextResponse.json({
      success: true,
      user: decoded,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message || "Session verification failed." },
      { status: 500 }
    );
  }
}
