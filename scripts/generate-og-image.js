const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

async function generateOgImage() {
  const width = 1200;
  const height = 630;

  // Read logo and resize to 160x160 circular
  const logoBuffer = await sharp('public/kishor-biswas-logo.png')
    .resize(160, 160)
    .toBuffer();

  const logoBase64 = `data:image/png;base64,${logoBuffer.toString('base64')}`;

  const svg = `
  <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <!-- Background Gradient -->
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0a0a0d" />
        <stop offset="50%" stop-color="#0e0e14" />
        <stop offset="100%" stop-color="#070709" />
      </linearGradient>

      <!-- Radial Glow 1 (Emerald) -->
      <radialGradient id="glow-emerald" cx="85%" cy="20%" r="45%">
        <stop offset="0%" stop-color="#34d399" stop-opacity="0.18" />
        <stop offset="60%" stop-color="#34d399" stop-opacity="0.02" />
        <stop offset="100%" stop-color="#0a0a0d" stop-opacity="0" />
      </radialGradient>

      <!-- Radial Glow 2 (Subtle Violet / Amber) -->
      <radialGradient id="glow-amber" cx="15%" cy="85%" r="50%">
        <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.12" />
        <stop offset="70%" stop-color="#f59e0b" stop-opacity="0.01" />
        <stop offset="100%" stop-color="#0a0a0d" stop-opacity="0" />
      </radialGradient>

      <clipPath id="circle-clip">
        <circle cx="1060" cy="180" r="80" />
      </clipPath>

      <!-- Filter for soft blur -->
      <filter id="soft-shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="12" stdDeviation="16" flood-color="#000000" flood-opacity="0.6"/>
      </filter>
    </defs>

    <!-- Background -->
    <rect width="${width}" height="${height}" fill="url(#bg)" />
    <rect width="${width}" height="${height}" fill="url(#glow-emerald)" />
    <rect width="${width}" height="${height}" fill="url(#glow-amber)" />

    <!-- Grid lines -->
    <g stroke="rgba(255,255,255,0.03)" stroke-width="1">
      <line x1="80" y1="0" x2="80" y2="630" />
      <line x1="360" y1="0" x2="360" y2="630" />
      <line x1="640" y1="0" x2="640" y2="630" />
      <line x1="920" y1="0" x2="920" y2="630" />
      <line x1="1120" y1="0" x2="1120" y2="630" />
      <line x1="0" y1="80" x2="1200" y2="80" />
      <line x1="0" y1="240" x2="1200" y2="240" />
      <line x1="0" y1="400" x2="1200" y2="400" />
      <line x1="0" y1="550" x2="1200" y2="550" />
    </g>

    <!-- Outer Card Border -->
    <rect x="30" y="30" width="1140" height="570" rx="28" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1.5" />

    <!-- Top Left Brand Badge -->
    <g transform="translate(80, 80)">
      <rect x="0" y="0" width="310" height="38" rx="19" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" />
      <circle cx="20" cy="19" r="4.5" fill="#34d399" />
      <text x="36" y="24" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" letter-spacing="1.5" fill="rgba(255,255,255,0.85)" text-transform="uppercase">OFFICIAL PERSONAL BRAND</text>
    </g>

    <!-- Top Right Domain Badge -->
    <g transform="translate(860, 80)">
      <text x="240" y="24" text-anchor="end" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" letter-spacing="1" fill="rgba(255,255,255,0.5)">ns-kishor.me</text>
    </g>

    <!-- Main Title Block -->
    <g transform="translate(80, 180)">
      <!-- Eyebrow -->
      <text x="0" y="0" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="600" letter-spacing="2.5" fill="#34d399" text-transform="uppercase">
        PORTFOLIO &amp; CREATIVE IDENTITY
      </text>

      <!-- Primary Name -->
      <text x="0" y="65" font-family="'Playfair Display', Georgia, serif" font-size="64" font-weight="700" fill="#ffffff" letter-spacing="-0.5">
        NS Kishor
      </text>

      <!-- Alternate Names & Bengali Identity -->
      <text x="350" y="65" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="400" fill="rgba(255,255,255,0.6)">
        (Kishor Biswas · কিশোর বিশ্বাস)
      </text>

      <!-- Roles -->
      <text x="0" y="125" font-family="system-ui, -apple-system, sans-serif" font-size="30" font-weight="600" fill="rgba(255,255,255,0.92)" letter-spacing="-0.3">
        UI/UX Designer &amp; Frontend Developer
      </text>

      <!-- Bio / Co-founder note -->
      <text x="0" y="172" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="400" fill="rgba(255,255,255,0.62)">
        CDO &amp; Co-Founder of Etarnity Global Innovation · Crafting design systems,
      </text>
      <text x="0" y="200" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="400" fill="rgba(255,255,255,0.62)">
        user experiences, and responsive web products from Khulna, Bangladesh.
      </text>
    </g>

    <!-- Circular Avatar with Glow & Ring -->
    <circle cx="1040" cy="240" r="90" fill="none" stroke="#34d399" stroke-opacity="0.3" stroke-width="2" />
    <circle cx="1040" cy="240" r="82" fill="#141419" stroke="rgba(255,255,255,0.2)" stroke-width="2" />
    <image href="${logoBase64}" x="960" y="160" width="160" height="160" clip-path="url(#circle-clip)" />

    <!-- Bottom Tech & Skills Pills -->
    <g transform="translate(80, 480)">
      <!-- Pill 1 -->
      <rect x="0" y="0" width="145" height="42" rx="21" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" />
      <text x="72" y="26" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="500" fill="rgba(255,255,255,0.85)">Product Design</text>

      <!-- Pill 2 -->
      <rect x="160" y="0" width="135" height="42" rx="21" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" />
      <text x="227" y="26" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="500" fill="rgba(255,255,255,0.85)">UI / UX Systems</text>

      <!-- Pill 3 -->
      <rect x="310" y="0" width="120" height="42" rx="21" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" />
      <text x="370" y="26" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="500" fill="rgba(255,255,255,0.85)">React &amp; Next.js</text>

      <!-- Pill 4 -->
      <rect x="445" y="0" width="125" height="42" rx="21" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" />
      <text x="507" y="26" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="500" fill="rgba(255,255,255,0.85)">Tailwind CSS</text>

      <!-- Pill 5 -->
      <rect x="585" y="0" width="160" height="42" rx="21" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" />
      <text x="665" y="26" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="500" fill="rgba(255,255,255,0.85)">Khulna, Bangladesh</text>
    </g>

    <!-- Bottom Right Verified Marker -->
    <g transform="translate(1000, 490)">
      <text x="100" y="20" text-anchor="end" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" letter-spacing="1" fill="#34d399" text-transform="uppercase">
        ✓ VERIFIED CREATIVE
      </text>
    </g>
  </svg>
  `;

  const outputBuffer = await sharp(Buffer.from(svg))
    .png({ quality: 95 })
    .toBuffer();

  fs.writeFileSync('public/og-image.png', outputBuffer);
  fs.writeFileSync('dest/og-image.png', outputBuffer);

  console.log('Successfully generated public/og-image.png and dest/og-image.png (1200x630)');
}

generateOgImage().catch(console.error);

