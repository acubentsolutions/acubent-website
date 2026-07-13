import { readFileSync } from "node:fs";
import { join } from "node:path";

const logoPath = join(process.cwd(), "docs", "Acubent_Logo.svg");

function getLogoSvg() {
  return readFileSync(logoPath, "utf8");
}

export async function GET() {
  return new Response(getLogoSvg(), {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=86400, immutable",
    },
  });
}
