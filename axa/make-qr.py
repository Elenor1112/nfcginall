"""Make the QR code shown on the back of each AXA card.

Run after adding a person to people.js:   python axa/make-qr.py
Writes axa/assets/qr-<key>.svg, which encodes https://id.elenor-host.com/AXA/<Key>.
Needs:  pip install qrcode
"""
import pathlib
import re

import qrcode

SITE = "https://id.elenor-host.com/AXA/"
HERE = pathlib.Path(__file__).parent

source = (HERE / "people.js").read_text(encoding="utf-8")
block = source[source.index("window.PEOPLE"):]
keys = re.findall(r"^  ([a-z0-9_-]+): \{", block, re.M)

for key in keys:
    qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=0)
    qr.add_data(SITE + key.capitalize())
    qr.make(fit=True)
    m = qr.get_matrix()
    n = len(m)
    # One path, one square per dark module: small and crisp at any size.
    d = "".join(f"M{x} {y}h1v1h-1z" for y, row in enumerate(m) for x, dark in enumerate(row) if dark)
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {n} {n}" shape-rendering="crispEdges">'
           f'<path fill="#fff" d="{d}"/></svg>\n')
    (HERE / "assets" / f"qr-{key}.svg").write_text(svg, encoding="utf-8")
    print(f"assets/qr-{key}.svg  ->  {SITE + key.capitalize()}")
