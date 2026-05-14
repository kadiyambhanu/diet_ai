import { NextResponse } from "next/server";
import type { ApiSuccessResponse } from "@/lib/types";

export async function POST() {
  const payload: ApiSuccessResponse = {
    ok: true,
    message: "Weight saved.",
  };
  return NextResponse.json(payload);
}
