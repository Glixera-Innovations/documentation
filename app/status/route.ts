import { NextResponse } from "next/server";

export const GET = function () {
  return NextResponse.json({ success: true }, { status: 200 });
};