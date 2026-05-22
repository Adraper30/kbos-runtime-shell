import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { exportReceipt } from "@/lib/receipts";

export async function GET() {

  const rows = db.prepare(`
    SELECT * FROM challenges
    ORDER BY id DESC
  `).all();

  return NextResponse.json(rows);
}

export async function POST(request: Request) {

  const body = await request.json();

  db.prepare(`
    INSERT INTO challenges (
      challenge_id,
      trace_id,
      title,
      status,
      created_at
    )
    VALUES (?, ?, ?, ?, ?)
  `).run(
    body.challenge_id,
    body.trace_id,
    body.title,
    "submitted",
    new Date().toISOString()
  );

  exportReceipt(
    "challenges",
    body.challenge_id + ".json",
    body
  );

  return NextResponse.json({
    status: "stored"
  });
}
