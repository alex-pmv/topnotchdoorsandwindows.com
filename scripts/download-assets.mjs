// Download every asset Top Notch Doors & Windows uses on its homepage.
// Files land in public/images/ (services + about + logo + hero) and public/seo/ (favicons).
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;

const HOST = "https://topnotchdoorsandwindows.com";
const UPLOAD = `${HOST}/wp-content/uploads/2025/04`;

const downloads = [
  // Logo + branding
  [`${UPLOAD}/cropped-logo.png`, "public/images/logo.png"],
  [`${UPLOAD}/cropped-logo-300x100.png`, "public/images/logo-300x100.png"],

  // Hero background slideshow
  [`${UPLOAD}/Top-Notch-Doors-Windows-Banner-1.jpg`, "public/images/hero-banner-1.jpg"],
  [`${UPLOAD}/Top-Notch-Doors-Windows-Banner-2.jpg`, "public/images/hero-banner-2.jpg"],

  // About section
  [`${UPLOAD}/About-image.png`, "public/images/about.png"],

  // Service cards
  [`${UPLOAD}/Sliding-Door-Repair.jpg`, "public/images/services/sliding-door-repair.jpg"],
  [`${UPLOAD}/Sliding-Door-Replacement.jpg`, "public/images/services/sliding-door-replacement.jpg"],
  [`${UPLOAD}/Sliding-Door-Installation-1.jpg`, "public/images/services/sliding-door-installation.jpg"],
  [`${UPLOAD}/Pocket-Door-Repair.jpg`, "public/images/services/pocket-door-repair.jpg"],
  [`${UPLOAD}/Pocket-Door-Installation.jpg`, "public/images/services/pocket-door-installation.jpg"],
  [`${UPLOAD}/Barn-Door-Installation.jpg`, "public/images/services/barn-door-installation.jpg"],
  [`${UPLOAD}/Barn-Door-Repair.jpg`, "public/images/services/barn-door-repair.jpg"],
  [`${UPLOAD}/Screen-Door-Installation.jpg`, "public/images/services/screen-door-installation.jpg"],
  [`${UPLOAD}/Screen-Door-Repair.jpg`, "public/images/services/screen-door-repair.jpg"],
  [`${UPLOAD}/Glass-Repair-and-Cutting.jpg`, "public/images/services/glass-repair-cutting.jpg"],
  [`${UPLOAD}/Impact-Window-Installation.jpg`, "public/images/services/impact-window-installation.jpg"],
  [`${UPLOAD}/Impact-Window-Replacement.jpg`, "public/images/services/impact-window-replacement.jpg"],
  [`${UPLOAD}/Impact-Window-Repair.jpg`, "public/images/services/impact-window-repair.jpg"],
  [`${UPLOAD}/Commercial-Door-Services.jpg`, "public/images/services/commercial-door-services.jpg"],

  // Favicons
  [`${UPLOAD}/cropped-New-Sliding-Door-Repair-Service-Card-39-32x32.png`, "public/seo/favicon-32.png"],
  [`${UPLOAD}/cropped-New-Sliding-Door-Repair-Service-Card-39-192x192.png`, "public/seo/favicon-192.png"],
  [`${UPLOAD}/cropped-New-Sliding-Door-Repair-Service-Card-39-180x180.png`, "public/seo/apple-touch-icon.png"],
];

async function fetchOne([url, rel]) {
  const dest = join(ROOT, rel);
  await mkdir(dirname(dest), { recursive: true });
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(dest, buf);
  console.log(`✓ ${rel}  (${buf.length.toLocaleString()} bytes)`);
}

async function run() {
  const batchSize = 4;
  for (let i = 0; i < downloads.length; i += batchSize) {
    await Promise.all(
      downloads.slice(i, i + batchSize).map((d) =>
        fetchOne(d).catch((e) => console.error("✗", d[1], e.message))
      )
    );
  }
  console.log("Done.");
}

run();
