import { readFileSync } from "node:fs";
import { join } from "node:path";

const logoPath = join(process.cwd(), "docs", "Acubent_Logo.svg");

function getFaviconSvg() {
  const svg = readFileSync(logoPath, "utf8");
  return svg.replace(
    '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" width="1254" height="1254">',
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="150 220 960 500">'
  );
}

export async function GET() {
  return new Response(getFaviconSvg(), {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=86400, immutable",
    },
  });
}
