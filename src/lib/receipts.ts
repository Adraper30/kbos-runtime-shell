import fs from "fs";
import path from "path";

export function exportReceipt(
  folder: string,
  fileName: string,
  payload: unknown
) {

  const targetFolder = path.join(process.cwd(), "receipts", folder);

  if (!fs.existsSync(targetFolder)) {
    fs.mkdirSync(targetFolder, { recursive: true });
  }

  const fullPath = path.join(targetFolder, fileName);

  fs.writeFileSync(
    fullPath,
    JSON.stringify(payload, null, 2),
    "utf8"
  );
}
