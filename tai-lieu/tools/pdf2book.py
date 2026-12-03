"""Chuyển 1 file PDF thành sách lật trên web (chỉ ảnh từng trang, không đưa file PDF lên web).
Cách dùng:  python3 tai-lieu/tools/pdf2book.py <file.pdf> <ma-sach>
Kết quả:    tai-lieu/sach/<ma-sach>/001.webp ... + book.json
Rồi thêm vào LEC_DOCS trong gate.js:  book:'<ma-sach>'  (xóa lock:true)."""
import sys, os, json, subprocess, tempfile, glob
from PIL import Image
pdf, slug = sys.argv[1], sys.argv[2]
out = os.path.join(os.path.dirname(__file__), '..', 'sach', slug)
os.makedirs(out, exist_ok=True)
for f in glob.glob(os.path.join(out, '*.webp')): os.remove(f)
with tempfile.TemporaryDirectory() as t:
    subprocess.run(['pdftoppm', '-r', '150', '-png', pdf, os.path.join(t, 'p')], check=True)
    pages = sorted(glob.glob(os.path.join(t, 'p-*.png')))
    w = h = 0
    for i, p in enumerate(pages, 1):
        im = Image.open(p).convert('RGB')
        if im.width > 1200: im = im.resize((1200, round(im.height * 1200 / im.width)), Image.LANCZOS)
        w, h = im.size if i == 1 else (w, h)
        im.save(os.path.join(out, '%03d.webp' % i), 'WEBP', quality=80, method=6)
json.dump({'pages': len(pages), 'w': w, 'h': h}, open(os.path.join(out, 'book.json'), 'w'))
print(slug, len(pages), 'trang', w, 'x', h)
