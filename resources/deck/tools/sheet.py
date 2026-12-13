"""Contact sheets of the frames that shoot.mjs wrote: python -I sheet.py <frames dir> <out dir> [columns] [rows]"""
import sys, glob, os
from PIL import Image, ImageDraw
src, out = sys.argv[1], sys.argv[2]
cols = int(sys.argv[3]) if len(sys.argv) > 3 else 2
rows = int(sys.argv[4]) if len(sys.argv) > 4 else 3
files = sorted(glob.glob(os.path.join(src, "*.jpg")))
os.makedirs(out, exist_ok=True)
W, H = 800, 450
for n in range(0, len(files), cols * rows):
    sheet = Image.new("RGB", (cols * W, rows * (H + 22)), "#222")
    d = ImageDraw.Draw(sheet)
    for i, f in enumerate(files[n:n + cols * rows]):
        x, y = (i % cols) * W, (i // cols) * (H + 22)
        sheet.paste(Image.open(f).resize((W, H), Image.LANCZOS), (x, y + 22))
        d.text((x + 6, y + 5), os.path.basename(f), fill="#fff")
    sheet.save(os.path.join(out, f"sheet-{n // (cols * rows) + 1:02d}.jpg"), quality=84)
print("sheets:", (len(files) + cols * rows - 1) // (cols * rows))
