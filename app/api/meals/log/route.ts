import { NextResponse } from "next/server";
import type { ApiSuccessResponse } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body || typeof body !== "object") {
      return NextResponse.json({ ok: false, error: "Invalid body" }, { status: 400 });
    }
    const payload: ApiSuccessResponse = {
      ok: true,
      message: "Meal logged successfully.",
    };
    return NextResponse.json(payload);
  } catch {
    return NextResponse.json({ ok: false, error: "Bad request" }, { status: 400 });
  }
}
