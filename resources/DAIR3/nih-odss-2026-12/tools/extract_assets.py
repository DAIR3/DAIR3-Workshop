"""Extracts the photographs of the base slides into assets/.

    python -I tools/extract_assets.py "<base deck>.pdf" assets

The base deck is "DAIR3-NIH-ODSS presentation Dec. 2026.pptx.pdf" (one folder up).
Each image is found by the page it is on and the corner of its box on that page,
so a re-export of the base deck that moves a picture is reported, not guessed.
Requires PyMuPDF and Pillow.
"""
import io, sys
import fitz
from PIL import Image

# (page, left, top) of the image box in PDF points -> (name, kind)
WANT = {
    (1, 376, 0): ("photo_classroom", "photo"),
    (4, 524, 142): ("photo_teams", "photo"),
    (2, 5, 97): ("team_liu", "face"),
    (2, 256, 99): ("team_gutierrez", "face"),
    (2, 490, 99): ("team_psilidis", "face"),
    (2, 724, 99): ("team_addison", "face"),
    (2, 22, 211): ("team_barner", "face"),
    (2, 256, 211): ("team_gagnon_bartsch", "face"),
    (2, 490, 211): ("team_hu", "face"),
    (2, 724, 211): ("team_hunt", "face"),
    (2, 22, 322): ("team_jagadish", "face"),
    (2, 256, 322): ("team_jenkins", "face"),
    (2, 490, 322): ("team_kaleba", "face"),
    (2, 724, 322): ("team_platt", "face"),
    (2, 22, 434): ("team_rampure", "face"),
    (2, 256, 434): ("team_rao", "face"),
    (2, 490, 434): ("team_shedden", "face"),
    (2, 724, 434): ("team_vaneseltine", "face"),
    (17, 45, 133): ("trainee_olorunfemi", "portrait"),
    (18, 45, 118): ("trainee_yin", "portrait"),
    (18, 44, 255): ("trainee_carli", "portrait"),
    (18, 91, 255): ("trainee_kanel", "portrait"),
    (18, 45, 360): ("trainee_fowler", "portrait"),
    (20, 70, 330): ("trainee_mitchell", "portrait"),
}

def main(pdf, out):
    doc = fitz.open(pdf)
    found = set()
    for pno, page in enumerate(doc, 1):
        for info in page.get_image_info(xrefs=True):
            key = (pno, round(info["bbox"][0]), round(info["bbox"][1]))
            if key not in WANT or not info["xref"]:
                continue
            name, kind = WANT[key]
            pix = fitz.Pixmap(doc, info["xref"])
            if pix.n - pix.alpha >= 4:
                pix = fitz.Pixmap(fitz.csRGB, pix)
            im = Image.open(io.BytesIO(pix.tobytes("png"))).convert("RGB")
            w, h = im.size
            if kind == "face":
                s = min(w, h)
                im = im.crop(((w - s) // 2, (h - s) // 2, (w - s) // 2 + s, (h - s) // 2 + s))
                if s > 360:
                    im = im.resize((360, 360), Image.LANCZOS)
            elif kind == "portrait":
                if h > 900:
                    im = im.resize((round(w * 900 / h), 900), Image.LANCZOS)
            else:
                if w > 1600:
                    im = im.resize((1600, round(h * 1600 / w)), Image.LANCZOS)
            im.save(f"{out}/{name}.jpg", quality=86, optimize=True)
            found.add(key)
            print(f"{name}.jpg  {im.size[0]}x{im.size[1]}  (source {w}x{h})")
    for key in sorted(set(WANT) - found):
        print("NOT FOUND:", key, WANT[key][0])

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
