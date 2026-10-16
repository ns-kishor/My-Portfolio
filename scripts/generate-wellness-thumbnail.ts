import ZAI from 'z-ai-web-dev-sdk'
import fs from 'fs'
import path from 'path'

async function main() {
  const outDir = path.join(process.cwd(), 'public', 'projects')
  fs.mkdirSync(outDir, { recursive: true })

  const prompt = [
    'Wellness companion mobile app UI design mockup,',
    'three overlapping iPhone screens floating on a deep charcoal background,',
    'soft sage green and warm coral accent colors,',
    'home screen showing daily wellness rings and mindful minutes counter,',
    'middle screen showing a meditation player with play button and waveform,',
    'third screen showing a sleep timeline with moon icon,',
    'rounded cards, gentle gradients, soft shadows,',
    'clean modern typography, premium iOS aesthetic,',
    'high-fidelity Figma render, 4k sharp detail,',
    'no readable text, no logos',
  ].join(' ')

  const outPath = path.join(outDir, 'wellness-companion.jpg')
  console.log('Generating →', outPath)

  const zai = await ZAI.create()
  const res = await zai.images.generations.create({
    prompt,
    size: '1344x768',
  })
  fs.writeFileSync(outPath, Buffer.from(res.data[0].base64, 'base64'))
  console.log('✓ saved', fs.statSync(outPath).size, 'bytes')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
