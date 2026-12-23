"""Builds the Play Coach take-home cards from games.json.
Run: python make_cards.py   (then print each HTML file to PDF from Chrome)"""
import io, json, os, re
import qrcode
from qrcode.image.svg import SvgPathImage

HERE = os.path.dirname(os.path.abspath(__file__))
QR_DIR = os.path.join(HERE, '..', 'QR codes')
HEAD = '''<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>Play Coach take-home card</title>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet">
<style>
@page{size:letter;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{width:8.5in;display:grid;grid-template-columns:repeat(2,4.25in);grid-auto-rows:5.5in;font-family:Nunito,Arial,sans-serif;color:#1B2A36;background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact}
article{padding:.36in .38in .34in;display:flex;flex-direction:column;overflow:hidden;border:0 dashed #B8C5CE}
article:nth-child(odd){border-right-width:1px}article:nth-child(4n+1),article:nth-child(4n+2){border-bottom-width:1px}article{break-inside:avoid}
.logo{height:.62in;align-self:flex-start;margin-left:-.06in}
h1,li{text-wrap:balance}h1{font:700 20.5pt/1.1 'Space Grotesk',Arial,sans-serif;color:#103A5A;margin-top:.1in}
.lead{font-size:11.5pt;line-height:1.32;margin-top:.07in}
.mid{display:flex;align-items:center;gap:.1in;margin:.07in 0 0 -.14in}
.qr{flex:none;width:1.95in;height:1.95in}.qr svg{width:100%;height:100%;display:block}
ul{list-style:none}li{font:600 10.5pt/1.2 'Space Grotesk',Arial,sans-serif;color:#103A5A;padding:.085in 0;border-bottom:1.5px solid #2BB6A8}li:last-child{border:0}
.free{font-weight:700;font-size:11pt;margin-top:.06in}
.url{white-space:nowrap;font:600 10.5pt 'Space Grotesk',Arial,sans-serif;color:#176B81;margin-top:.02in}
.legal{font-size:6.8pt;line-height:1.3;color:#4E6170;margin-top:auto}
</style></head><body>'''

def card(game):
    page = f"{game['slug']}-play-coach"
    qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=4, box_size=20)
    qr.add_data(f'https://www.levelupgloucester.org/{page}')
    qr.make(fit=True)
    qr.make_image(fill_color='#103A5A', back_color='white').save(os.path.join(QR_DIR, f'{page}-qr.png'))
    buffer = io.BytesIO()
    qr.make_image(image_factory=SvgPathImage).save(buffer)
    svg = buffer.getvalue().decode()
    svg = svg[svg.index('<svg'):].replace('#000000', '#103A5A')
    puzzle = game['slug'] == 'puzzles'
    title = 'Doing a puzzle at home?' if puzzle else f"Playing {game['name']} at home?".replace('Who? at', 'Who at')
    title = title.replace('&', '&amp;')
    ages = game['ages'].split('–')[0] + ' and up' if '+' in game['ages'] else game['ages']
    url = f'levelupgloucester.org/{page}'
    size = min(10.5, 10.5 * 42 / len(url))
    legal = game['legal'].replace('&', '&amp;')
    if puzzle: legal = legal.replace('This guide works', 'The Play Coach works')
    else: legal = 'Level Up Gloucester is a 501(c)(3) nonprofit. ' + legal
    items = ''.join('<li>' + re.sub(r'"([^"]*)"', r'“\1”', m) + '</li>' for m in game['moments'])
    return f'''<article data-slug="{game['slug']}">
<img class="logo" src="logo.svg" alt="Level Up Gloucester">
<h1>{title}</h1>
<p class="lead">Scan this and keep it open while you {'work' if puzzle else 'play'}. Tap what just happened and get something to say.</p>
<div class="mid"><div class="qr">{svg}</div>
<ul>{items}</ul></div>
<p class="free">Free for ages {ages}. No app, no sign-up.</p>
<p class="url" style="font-size:{size:.1f}pt">{url}</p>
<p class="legal">{legal}</p>
</article>'''

games = json.load(io.open(os.path.join(HERE, 'games.json'), encoding='utf-8'))
cards = [card(g) for g in games]
def write(name, html):
    io.open(os.path.join(HERE, name), 'w', encoding='utf-8').write(HEAD + html + '</body></html>')
for game, html in zip(games, cards):
    write(f"{game['slug']}.html", html * 4)
write('all.html', ''.join(cards))
