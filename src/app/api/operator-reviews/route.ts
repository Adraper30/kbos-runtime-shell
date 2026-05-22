import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { exportReceipt } from "@/lib/receipts";

export async function GET() {

  const rows = db.prepare(`
    SELECT * FROM operator_reviews
    ORDER BY id DESC
  `).all();

  return NextResponse.json(rows);
}

export async function POST(request: Request) {

  const body = await request.json();

  db.prepare(`
    INSERT INTO operator_reviews (
      review_id,
      challenge_id,
      operator_id,
      review_note,
      created_at
    )
    VALUES (?, ?, ?, ?, ?)
  `).run(
    body.review_id,
    body.challenge_id,
    body.operator_id,
    body.review_note,
    new Date().toISOString()
  );

  exportReceipt(
    "operator_reviews",
    body.review_id + ".json",
    body
  );

  return NextResponse.json({
    status: "stored"
  });
}
