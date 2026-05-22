import crypto from "crypto";

export function generateSHA256(payload: unknown) {

  return crypto
    .createHash("sha256")
    .update(JSON.stringify(payload))
    .digest("hex");
}

export function verifyHash(
  payload: unknown,
  expectedHash: string
) {

  const calculated = generateSHA256(payload);

  return calculated === expectedHash;
}
