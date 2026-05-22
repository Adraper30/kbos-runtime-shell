import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { sha256 } from "@/lib/hash";

type ReviewRecord = {
  id: number;
  review_hash: string | null;
  hash_chain_position: number | null;
};

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const challengeId = String(body.challenge_id ?? "").trim();
    const operatorId = String(body.operator_id ?? "").trim();
    const reviewNote = String(body.review_note ?? "").trim();

    if (!challengeId || !operatorId || !reviewNote) {
      return NextResponse.json(
        { ok: false, error: "challenge_id, operator_id, and review_note required" },
        { status: 400 }
      );
    }

    const previous = db.prepare(`
      SELECT id, review_hash, hash_chain_position
      FROM operator_reviews
      WHERE challenge_id = ?
      ORDER BY id DESC
      LIMIT 1
    `).get(challengeId) as ReviewRecord | undefined;

    const previousHash = previous?.review_hash ?? "GENESIS";
    const nextPosition = (previous?.hash_chain_position ?? 0) + 1;
    const createdAt = new Date().toISOString();
    const reviewId = `REV-${Date.now()}`;
    const chainId = `CHAIN-${challengeId}`;

    const payload = JSON.stringify({
      review_id: reviewId,
      challenge_id: challengeId,
      operator_id: operatorId,
      review_note: reviewNote,
      previous_review_hash: previousHash,
      created_at: createdAt,
      position: nextPosition
    });

    const reviewHash = sha256(payload);

    const result = db.prepare(`
      INSERT INTO operator_reviews (
        review_id,
        challenge_id,
        operator_id,
        review_note,
        created_at,
        review_hash,
        previous_review_hash,
        review_chain_id,
        hash_chain_position,
        integrity_status,
        tamper_detected
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      reviewId,
      challengeId,
      operatorId,
      reviewNote,
      createdAt,
      reviewHash,
      previousHash,
      chainId,
      nextPosition,
      "VERIFIED",
      0
    );

    return NextResponse.json({
      ok: true,
      inserted_review_id: result.lastInsertRowid,
      review_id: reviewId,
      review_hash: reviewHash,
      previous_review_hash: previousHash,
      chain_position: nextPosition,
      review_chain_id: chainId,
      integrity_status: "VERIFIED"
    });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: String(error) },
      { status: 500 }
    );
  }
}
