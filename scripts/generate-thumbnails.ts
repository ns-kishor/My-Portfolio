import ZAI from 'z-ai-web-dev-sdk'
import fs from 'fs'
import path from 'path'

async function generate(prompt: string, outPath: string, size: string) {
  const zai = await ZAI.create()
  console.log(`Generating → ${outPath}`)
  console.log(`  prompt: ${prompt.slice(0, 120)}...`)
  const res = await zai.images.generations.create({ prompt, size })
  const b64 = res.data[0].base64
  fs.writeFileSync(outPath, Buffer.from(b64, 'base64'))
  console.log(`  ✓ saved (${fs.statSync(outPath).size} bytes)`)
}

async function main() {
  const outDir = path.join(process.cwd(), 'public', 'projects')
  fs.mkdirSync(outDir, { recursive: true })

  // 1. Finance Dashboard — UI/UX Design, Web Application
  const financePrompt = [
    'Modern fintech web application dashboard UI design mockup,',
    'dark theme with deep charcoal background and subtle emerald green accent,',
    'large financial line chart showing portfolio growth on the left,',
    'smaller donut chart and bar chart widgets on the right,',
    'sidebar navigation with thin icons, top bar with search and user avatar,',
    'clean sans-serif typography, generous whitespace, glassmorphism cards,',
    'editorial-quality high-fidelity product screenshot,',
    'designed in Figma, premium SaaS aesthetic, sharp 4k rendering,',
    'no text overlay, no logos, no readable words',
  ].join(' ')

  // 2. Elevate Your Brand — Website Design + Branding
  const brandPrompt = [
    'Elegant brand identity and website design mockup for a luxury fashion house,',
    'dark editorial mood, deep black background with warm gold accents,',
    'overlapping brand collateral: business card, logo mark on textured paper,',
    'macbook screen showing a minimal fashion website hero,',
    'color palette swatches in the corner, geometric monogram logo,',
    'high-end art direction, photography of physical brand assets,',
    'soft cinematic lighting, premium studio quality,',
    '4k sharp detail, no readable text, no logos',
  ].join(' ')

  await Promise.all([
    generate(financePrompt, path.join(outDir, 'finance-dashboard.jpg'), '1344x768'),
    generate(brandPrompt, path.join(outDir, 'elevate-your-brand.jpg'), '1344x768'),
  ])

  console.log('\nAll thumbnails generated.')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
