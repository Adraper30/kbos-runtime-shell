import { db } from "@/lib/db";
import { sha256 } from "@/lib/hash";

export type IntegrityState =
  | "VERIFIED"
  | "DRIFT_DETECTED"
  | "CHAIN_BROKEN"
  | "GENESIS_ONLY"
  | "RECOMPUTATION_PENDING";

type ReviewRow = {
  id: number;
  review_id: string;
  challenge_id: string;
  operator_id: string;
  review_note: string;
  created_at: string;
  review_hash: string | null;
  previous_review_hash: string | null;
  hash_chain_position: number | null;
};

export function recomputeIntegrity() {

  const rows = db.prepare(`
    SELECT
      id,
      review_id,
      challenge_id,
      operator_id,
      review_note,
      created_at,
      review_hash,
      previous_review_hash,
      hash_chain_position
    FROM operator_reviews
    ORDER BY id ASC
  `).all() as ReviewRow[];

  if (rows.length === 0) {

    return {
      integrity_state: "GENESIS_ONLY",
      records: []
    };
  }

  let previousHash = "GENESIS";

  const audited = rows.map((row, index) => {

    const payload = JSON.stringify({
      review_id: row.review_id,
      challenge_id: row.challenge_id,
      operator_id: row.operator_id,
      review_note: row.review_note,
      previous_review_hash: previousHash,
      created_at: row.created_at,
      position: row.hash_chain_position
    });

    const recomputedHash = sha256(payload);

    const hashMatches =
      recomputedHash === row.review_hash;

    const previousMatches =
      row.previous_review_hash === previousHash;

    let integrityState: IntegrityState =
      "VERIFIED";

    if (!hashMatches) {
      integrityState = "DRIFT_DETECTED";
    }

    if (!previousMatches) {
      integrityState = "CHAIN_BROKEN";
    }

    const auditedRow = {
      review_id: row.review_id,
      stored_hash: row.review_hash,
      recomputed_hash: recomputedHash,
      previous_review_hash: row.previous_review_hash,
      expected_previous_hash: previousHash,
      hash_matches: hashMatches,
      previous_matches: previousMatches,
      integrity_state: integrityState,
      downstream_affected: !hashMatches || !previousMatches,
      chain_position: row.hash_chain_position
    };

    previousHash =
      row.review_hash ?? previousHash;

    return auditedRow;
  });

  const hasDrift =
    audited.some(
      (x) =>
        x.integrity_state !== "VERIFIED"
    );

  return {
    integrity_state:
      hasDrift
        ? "DRIFT_DETECTED"
        : "VERIFIED",
    records: audited
  };
}
