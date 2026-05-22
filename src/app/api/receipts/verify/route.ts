import fs from "fs";
import path from "path";

import { NextResponse } from "next/server";

import {
  generateSHA256,
  verifyHash
} from "@/lib/integrity/hash";

export async function GET() {

  const receiptPath = path.join(
    process.cwd(),
    "receipts",
    "challenges",
    "CHAL-001.json"
  );

  if (!fs.existsSync(receiptPath)) {

    return NextResponse.json({
      verified: false,
      reason: "receipt_missing"
    });
  }

  const raw = fs.readFileSync(
    receiptPath,
    "utf8"
  );

  const parsed = JSON.parse(raw);

  const calculatedHash = generateSHA256(parsed);

  const verified = verifyHash(
    parsed,
    calculatedHash
  );

  return NextResponse.json({
    verified,
    hash: calculatedHash,
    receipt: parsed
  });
}
