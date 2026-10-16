"""
Generate sample award/certificate PDFs for the Achievements section.

Each PDF is a single-page, formally-styled certificate with:
- An ornate border
- A serif headline (award name)
- Recipient + issuer + date + signature line
- A subtle gold-on-cream color scheme

Outputs to /home/z/my-project/public/achievements/*.pdf
"""

import os
from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib.colors import HexColor
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

# Try to register nicer fonts; fall back to built-ins.
try:
    pdfmetrics.registerFont(TTFont(
        'Serif', '/usr/share/fonts/truetype/noto-serif-sc/NotoSerifSC-Regular.ttf'))
except Exception:
    pass

try:
    pdfmetrics.registerFont(TTFont(
        'SerifBold', '/usr/share/fonts/truetype/noto-serif-sc/NotoSerifSC-Bold.ttf'))
except Exception:
    pass

# Fallbacks — Times is always available
SERIF = 'Serif' if 'Serif' in pdfmetrics.getRegisteredFontNames() else 'Times-Roman'
SERIF_BOLD = 'SerifBold' if 'SerifBold' in pdfmetrics.getRegisteredFontNames() else 'Times-Bold'
SERIF_ITALIC = 'Times-Italic'
SANS = 'Helvetica'

CREAM = HexColor('#faf6ee')
GOLD = HexColor('#b08d3a')
DARK = HexColor('#1a1a1a')
MUTED = HexColor('#6a6a6a')

OUT_DIR = '/home/z/my-project/public/achievements'
os.makedirs(OUT_DIR, exist_ok=True)

PAGE_W, PAGE_H = letter  # 612 x 792

ACHIEVEMENTS = [
    {
        'slug': 'awwwards-site-of-the-day',
        'filename': 'awwwards-site-of-the-day.pdf',
        'org': 'Awwwards',
        'title': 'Site of the Day',
        'subtitle': 'In recognition of design excellence on the World Wide Web',
        'project': 'Maison Vire — SS26 Lookbook',
        'date': 'June 14, 2025',
        'signer': 'Matthias Conte',
        'signer_title': 'Jury Chair, Awwwards',
        'id': 'AWWD-SOD-25-0614',
    },
    {
        'slug': 'css-design-awards-winner',
        'filename': 'css-design-awards-winner.pdf',
        'title': 'Website of the Day — Winner',
        'subtitle': 'Awarded for innovation in interactive web design',
        'org': 'CSS Design Awards',
        'project': 'Lumen Finance — Marketing Site',
        'date': 'April 02, 2025',
        'signer': 'Sofia Martins',
        'signer_title': 'Curator, CSS Design Awards',
        'id': 'CDA-WOTD-25-0402',
    },
    {
        'slug': 'fwa-of-the-day',
        'filename': 'fwa-of-the-day.pdf',
        'title': 'FWA of the Day',
        'subtitle': 'For a project that sets a new benchmark in digital design',
        'org': 'The FWA',
        'project': 'Pulse Analytics — Data Storytelling Microsite',
        'date': 'February 21, 2025',
        'signer': 'Jonas Lindqvist',
        'signer_title': 'Director, The FWA',
        'id': 'FWA-OTD-25-0221',
    },
    {
        'slug': 'communication-arts-certificate',
        'filename': 'communication-arts-certificate.pdf',
        'title': 'Certificate of Excellence',
        'subtitle': 'Design Annual — Interactive Category',
        'org': 'Communication Arts',
        'project': 'Atelier Vert — Brand & Identity System',
        'date': 'November 08, 2024',
        'signer': 'Linda K. Huang',
        'signer_title': 'Editor, Communication Arts',
        'id': 'CA-DE-24-1108',
    },
    {
        'slug': 'ida-design-award',
        'filename': 'ida-design-award.pdf',
        'title': 'Gold Winner — Mobile App Design',
        'subtitle': 'International Design Awards',
        'org': 'IDA — International Design Awards',
        'project': 'Wellness Companion — Mobile App',
        'date': 'October 15, 2024',
        'signer': 'Hossein Farmani',
        'signer_title': 'Founder, IDA',
        'id': 'IDA-GOLD-24-1015',
    },
    {
        'slug': 'ux-awards-finalist',
        'filename': 'ux-awards-finalist.pdf',
        'title': 'Finalist — Best User Experience',
        'subtitle': 'UX Awards — Product Category',
        'org': 'UX Awards',
        'project': 'Northstar Capital — Trading Dashboard',
        'date': 'September 28, 2024',
        'signer': 'Bobbie Wood',
        'signer_title': 'President, UX Awards',
        'id': 'UX-FIN-24-0928',
    },
]


def draw_border(c: canvas.Canvas, inset: float, color=GOLD, line_w=1.2):
    """Two nested rectangular borders."""
    c.setStrokeColor(color)
    c.setLineWidth(line_w)
    c.rect(inset, inset, PAGE_W - 2 * inset, PAGE_H - 2 * inset, stroke=1, fill=0)
    c.setLineWidth(0.4)
    c.rect(inset + 8, inset + 8,
           PAGE_W - 2 * inset - 16, PAGE_H - 2 * inset - 16,
           stroke=1, fill=0)


def draw_corner_ornaments(c: canvas.Canvas, color=GOLD):
    """Small decorative L-shapes in the four corners."""
    s = 14
    off = 36
    c.setStrokeColor(color)
    c.setLineWidth(1)
    # top-left
    c.line(off, PAGE_H - off, off + s, PAGE_H - off)
    c.line(off, PAGE_H - off, off, PAGE_H - off - s)
    # top-right
    c.line(PAGE_W - off, PAGE_H - off, PAGE_W - off - s, PAGE_H - off)
    c.line(PAGE_W - off, PAGE_H - off, PAGE_W - off, PAGE_H - off - s)
    # bottom-left
    c.line(off, off, off + s, off)
    c.line(off, off, off, off + s)
    # bottom-right
    c.line(PAGE_W - off, off, PAGE_W - off - s, off)
    c.line(PAGE_W - off, off, PAGE_W - off, off + s)


def draw_centered(c: canvas.Canvas, y: float, text: str, font, size, color=DARK):
    c.setFont(font, size)
    c.setFillColor(color)
    w = c.stringWidth(text, font, size)
    c.drawString((PAGE_W - w) / 2, y, text)


def draw_divider(c: canvas.Canvas, y: float, width: float = 220, color=GOLD):
    c.setStrokeColor(color)
    c.setLineWidth(0.8)
    x = (PAGE_W - width) / 2
    c.line(x, y, x + width, y)


def make_certificate(c: canvas.Canvas, data: dict):
    # Cream background
    c.setFillColor(CREAM)
    c.rect(0, 0, PAGE_W, PAGE_H, stroke=0, fill=1)

    # Border + ornaments
    draw_border(c, inset=28, color=GOLD, line_w=1.4)
    draw_corner_ornaments(c, color=GOLD)

    # Issuer line at top
    draw_centered(c, PAGE_H - 110, data['org'].upper(),
                  SANS, 11, MUTED)
    # Tiny tracked label using letter-spacing simulation
    c.setFillColor(MUTED)

    # Decorative diamond divider under issuer
    c.setStrokeColor(GOLD)
    c.setFillColor(GOLD)
    cx, cy = PAGE_W / 2, PAGE_H - 132
    c.saveState()
    c.translate(cx, cy)
    c.rotate(45)
    c.rect(-2.5, -2.5, 5, 5, stroke=0, fill=1)
    c.restoreState()

    # "Certificate of" small label
    draw_centered(c, PAGE_H - 175, 'CERTIFICATE OF', SANS, 10, MUTED)

    # Main title (award name) — large serif
    draw_centered(c, PAGE_H - 220, data['title'].upper(),
                  SERIF_BOLD, 32, DARK)

    # Subtitle italic
    draw_centered(c, PAGE_H - 252, data['subtitle'],
                  SERIF_ITALIC, 13, MUTED)

    # Divider
    draw_divider(c, PAGE_H - 280, width=180)

    # "This is to certify that"
    draw_centered(c, PAGE_H - 320,
                  'This is to certify that', SERIF_ITALIC, 12, MUTED)

    # Recipient
    draw_centered(c, PAGE_H - 358, 'Kishor Biswas', SERIF_BOLD, 28, DARK)

    # Project line
    draw_centered(c, PAGE_H - 390,
                  'has been recognized for the project',
                  SERIF_ITALIC, 11, MUTED)
    draw_centered(c, PAGE_H - 415, data['project'],
                  SERIF, 14, DARK)

    # Date line
    draw_centered(c, PAGE_H - 470,
                  f'Awarded on  {data["date"]}',
                  SANS, 11, MUTED)

    # Signature + seal area
    sig_y = 110

    # Signature line
    c.setStrokeColor(DARK)
    c.setLineWidth(0.6)
    c.line(120, sig_y, 290, sig_y)
    c.setFont(SANS, 10)
    c.setFillColor(DARK)
    c.drawString(120, sig_y - 14, data['signer'])
    c.setFont(SANS, 8)
    c.setFillColor(MUTED)
    c.drawString(120, sig_y - 26, data['signer_title'])

    # Issuing org line
    c.setStrokeColor(DARK)
    c.line(PAGE_W - 290, sig_y, PAGE_W - 120, sig_y)
    c.setFont(SANS, 10)
    c.setFillColor(DARK)
    org_label = data['org']
    org_w = c.stringWidth(org_label, SANS, 10)
    c.drawString(PAGE_W - 120 - (170 - org_w) / 2, sig_y - 14, org_label)
    c.setFont(SANS, 8)
    c.setFillColor(MUTED)
    c.drawString(PAGE_W - 290, sig_y - 26, 'Issuing Organization')

    # Gold seal (right side, between text and signature)
    seal_cx, seal_cy = PAGE_W / 2, sig_y + 4
    c.saveState()
    c.translate(seal_cx, seal_cy)
    # outer ring
    c.setStrokeColor(GOLD)
    c.setLineWidth(1.2)
    c.circle(0, 0, 32, stroke=1, fill=0)
    c.setLineWidth(0.4)
    c.circle(0, 0, 28, stroke=1, fill=0)
    # inner fill
    c.setFillColor(GOLD)
    c.circle(0, 0, 22, stroke=0, fill=1)
    # star
    c.setFillColor(CREAM)
    star_r = 12
    import math
    pts = []
    for i in range(10):
        ang = math.pi / 2 + i * math.pi / 5
        r = star_r if i % 2 == 0 else star_r * 0.45
        pts.append((r * math.cos(ang), r * math.sin(ang)))
    p = c.beginPath()
    p.moveTo(*pts[0])
    for x, y in pts[1:]:
        p.lineTo(x, y)
    p.close()
    c.drawPath(p, stroke=0, fill=1)
    c.restoreState()

    # Certificate ID at bottom
    c.setFont(SANS, 8)
    c.setFillColor(MUTED)
    id_text = f'Certificate ID: {data["id"]}'
    id_w = c.stringWidth(id_text, SANS, 8)
    c.drawString((PAGE_W - id_w) / 2, 56, id_text)

    # Verify line
    c.setFont(SANS, 7)
    verify = 'Verify at ' + data['org'].lower().replace(' ', '') + '.org/verify'
    v_w = c.stringWidth(verify, SANS, 7)
    c.drawString((PAGE_W - v_w) / 2, 44, verify)


def main():
    for data in ACHIEVEMENTS:
        out_path = os.path.join(OUT_DIR, data['filename'])
        c = canvas.Canvas(out_path, pagesize=letter)
        make_certificate(c, data)
        c.showPage()
        c.save()
        size = os.path.getsize(out_path)
        print(f'  ✓ {data["filename"]:42s} {size:>6} bytes  —  {data["title"]}')
    print(f'\nGenerated {len(ACHIEVEMENTS)} certificates in {OUT_DIR}')


if __name__ == '__main__':
    main()
