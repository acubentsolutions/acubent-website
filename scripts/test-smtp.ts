/**
 * Test Gmail SMTP locally. Run from project root:
 *   npx tsx scripts/test-smtp.ts
 *
 * Requires .env.local with SMTP_USER and SMTP_PASS
 */
import { readFileSync, existsSync } from "fs";
import { resolve } from "path";
import nodemailer from "nodemailer";

function loadEnvLocal() {
  const envPath = resolve(process.cwd(), ".env.local");
  if (!existsSync(envPath)) {
    console.error("Missing .env.local");
    process.exit(1);
  }

  const content = readFileSync(envPath, "utf8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    process.env[key] = value;
  }
}

async function main() {
  loadEnvLocal();

  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim().replace(/\s+/g, "");

  if (!user || !pass) {
    console.error("SMTP_USER or SMTP_PASS missing in .env.local");
    process.exit(1);
  }

  console.log("Testing Gmail SMTP for:", user);
  console.log("App password length:", pass.length, "(should be 16)");

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });

  try {
    await transporter.verify();
    console.log("SUCCESS: Gmail SMTP login works.");
  } catch (error) {
    console.error("FAILED:", error instanceof Error ? error.message : error);
    console.error("\nGenerate a NEW App Password while logged in as", user);
    console.error("https://myaccount.google.com/apppasswords");
    process.exit(1);
  }
}

main();
