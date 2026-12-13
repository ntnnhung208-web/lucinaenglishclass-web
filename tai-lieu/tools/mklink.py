# Tạo link riêng cho tài liệu: python3 tools/mklink.py <id> "<tiêu đề>" "<mô tả>" [thư mục sách để lấy ảnh bìa]
import sys,os
from PIL import Image
i,t,d=sys.argv[1:4];bk=sys.argv[4] if len(sys.argv)>4 else ''
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));o=os.path.join(R,i);os.makedirs(o,exist_ok=True)
img=''
if bk:
    im=Image.open(os.path.join(R,'sach',bk,'001.webp')).convert('RGB');W,H=1200,630
    bg=Image.new('RGB',(W,H),(93,3,144));im.thumbnail((W-80,H-40));bg.paste(im,((W-im.width)//2,(H-im.height)//2));bg.save(os.path.join(o,'og.jpg'),quality=86)
    img='<meta property="og:image" content="https://lucinaenglishclass.com/tai-lieu/'+i+'/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">'
h=f'''<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{t} · Tài liệu miễn phí · Lucina English Class</title>
<meta name="description" content="{d}"><meta property="og:type" content="website"><meta property="og:title" content="{t} · Tài liệu miễn phí từ Cô Lucy"><meta property="og:description" content="{d}">{img}
<meta property="og:url" content="https://lucinaenglishclass.com/tai-lieu/{i}/">
<meta http-equiv="refresh" content="0;url=../?doc={i}">
<script>location.replace('../?doc={i}'+(location.search?'&'+location.search.slice(1):''))</script>
</head><body style="font-family:system-ui;padding:40px;text-align:center"><a href="../?doc={i}">Mở tài liệu: {t}</a></body></html>
'''
open(os.path.join(o,'index.html'),'w').write(h);print('https://lucinaenglishclass.com/tai-lieu/'+i+'/')
