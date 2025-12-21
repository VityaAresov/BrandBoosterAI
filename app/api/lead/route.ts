import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    console.log("Lead submission", data);
  } catch (error) {
    console.error("Lead submission parse error", error);
  }

  return NextResponse.json({ ok: true });
}
