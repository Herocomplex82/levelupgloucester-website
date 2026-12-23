"""Speed Battle QR take-home card, same look as the Play Coach cards.
Run: python make_speed_battle_card.py  -> speed-battle.html (4 per letter page)"""
import ast, io, os
import qrcode
from qrcode.image.svg import SvgPathImage

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = io.open(os.path.join(HERE, 'make_cards.py'), encoding='utf-8').read()
HEAD = next(n.value.value for n in ast.parse(SRC).body
            if isinstance(n, ast.Assign) and n.targets[0].id == 'HEAD')
URL = 'https://www.levelupgloucester.org/game-guides#speed-battle'

qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=4, box_size=20)
qr.add_data(URL)
qr.make(fit=True)
qr.make_image(fill_color='#103A5A', back_color='white').save(
    os.path.join(HERE, '..', 'QR codes', 'speed-battle-qr.png'))
buf = io.BytesIO()
qr.make_image(image_factory=SvgPathImage).save(buf)
svg = buf.getvalue().decode()
svg = svg[svg.index('<svg'):].replace('#000000', '#103A5A')

steps = ['Pick one Pokémon card', 'Flip the coin', 'Compare one number', 'First to 3 points wins']
card = f'''<article data-slug="speed-battle">
<img class="logo" src="logo.svg" alt="Level Up Gloucester">
<h1>Want to play Speed Battle at home?</h1>
<p class="lead">Scan this to print the picture card and the full rules. Kids who aren’t reading yet can play too.</p>
<div class="mid"><div class="qr">{svg}</div>
<ul>{''.join(f'<li>{s}</li>' for s in steps)}</ul></div>
<p class="free">Free to print. No app, no sign-up.</p>
<p class="url" style="font-size:10pt">levelupgloucester.org/game-guides</p>
<p class="legal">Level Up Gloucester is a 501(c)(3) nonprofit. Speed Battle is a fan-made game, not for sale. Pokémon is a trademark of Nintendo, Creatures Inc. and GAME FREAK inc., who don’t endorse it.</p>
</article>'''
io.open(os.path.join(HERE, 'speed-battle.html'), 'w', encoding='utf-8').write(HEAD + card * 4 + '</body></html>')
