import json,html
OUT='/home/claude/lucinaenglishclass-web/luyen-tap/'
D=json.load(open('/home/claude/lt/dict.json'))
E4B='https://e4b.lucinaenglishclass.com/?utm_source=luyen-tap&utm_medium=web&utm_campaign='
def head(title,desc,path,css_extra=''):
    return f'''<!doctype html>
<html lang="vi">
<head><link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png"><link rel="apple-touch-icon" href="/favicon-180.png">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="https://lucinaenglishclass.com/luyen-tap/{path}">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/tu-vung/app.css?v=1798690002"><link rel="stylesheet" href="/luyen-tap/lt.css?v=9">
</head>
<body>
<header class="tv-h">
  <a class="logo" href="/" aria-label="Lucina English Class"><img src="/assets/lec-logo.png" alt="Lucina English Class"></a>
  <div class="t">Luyện tập miễn phí<small>Cùng Cô Lucy</small></div>
  <a class="chip" href="/luyen-tap/" style="text-decoration:none">Menu luyện tập</a>
  <a class="chip o" href="{E4B}header" target="_blank" rel="noopener" style="text-decoration:none">Tìm hiểu khóa E4B →</a>
</header>
'''
FOOT='''<footer class="foot"><div class="wrap">© Lucina English Class · <a href="/">lucinaenglishclass.com</a> · Zalo tư vấn 0877.986.766</div></footer>
<script src="/luyen-tap/lt.js?v=3"></script>
'''
def hero(eb,h1,p,img=False):
    ph='<img class="hp" src="/assets/lucy-hero.jpg" alt="Cô Lucy" width="320" height="400">' if img else ''
    return f'<section class="hub-hero{" hp-on" if img else ""}"><div class="wrap"><div class="ht"><span class="eb">{eb}</span><h1>{h1}</h1><p>{p}</p></div>{ph}</div></section>\n'
def e4bbox(msg,campaign):
    return f'<div class="e4b big" style="margin-top:50px"><b>{msg[0]}</b><p>{msg[1]}</p><a href="{E4B}{campaign}" target="_blank" rel="noopener">Tìm hiểu khóa E4B →</a></div>'

# ---- video data ----
SER=[("ugaVZHHohYw","Học tiếng Anh từ con số 0 đến B2, hoàn toàn miễn phí","Giới thiệu"),
("FxuAu7jf_MI","Bảng chữ cái","Bài 1"),("g3jqCzGiUxI","Chữ cái hay đọc nhầm","Bài 2"),("t8tnYgHEtnM","Đánh vần tên và email","Bài 3"),
("2WZBaRn2ys0","Đếm số 0 đến 10","Bài 4"),("O6fLMIuLt3Q","Đại từ nhân xưng","Bài 5"),("0yL-e560p7U","To be hiện tại: am, is, are","Bài 6"),
("17tlGhoALPY","Tính từ sở hữu","Bài 7"),("ojgVTE00O3Y","Đếm từ 11 đến 20","Bài 8"),("bjp4OpqiIvQ","Động từ cơ bản","Bài 9"),
("ApVv6dZEHBA","Từ để hỏi","Bài 10"),("MvA8c4iV76k","Các từ loại trong tiếng Anh (phần 1)","Bài 11"),("1guvCpZcQUs","Các từ loại trong tiếng Anh (phần 2)","Bài 11"),
("JjSVX77TwSM","Danh từ là gì? Cách dùng trong câu","Bài 12"),("cM5KoBeW2ec","Danh từ đếm được và không đếm được","Bài 12"),
("gSCe2ylUKPA","Mạo từ a/an","Bài 13"),("9j27ePMorN8","Mạo từ the","Bài 14"),
("UlSgdR5cP9U","Cách chia danh từ số nhiều: đuôi s, es","Bài 15"),("13IRKlE2QRk","Danh từ số nhiều bất quy tắc","Bài 15"),
("qOL1aLcQ5Ao","Đại từ là gì?","Bài 16"),("ORsJvy7oeNI","Đại từ: chủ ngữ, tân ngữ, sở hữu","Bài 16"),
("EDrY3ZyTT2s","Trật tự câu S + V + O","Bài 18"),("WSBXRIN_yIU","Giới từ: 8 giới từ cơ bản","Bài 21"),("6ud2C4fUprs","Liên từ: and, but, or, because, so","Bài 22")]
PL=[("PLLgVEkII1ygeyBer-sUpGXrTqXGoJxFE4","Xóa mất gốc tiếng Anh toàn diện","12 video","#6D28B8"),
("PLLgVEkII1ygc4_aIMTF5bMxnrZXDxeOjw","Kiến thức phát âm tiếng Anh","33 video","#0E7C86"),
("PLLgVEkII1ygeU9Dw0IQevyIXGG2srAhCm","Kiến thức ngữ pháp tiếng Anh","18 video","#C2410C"),
("PLLgVEkII1ygclICcQjyfgJMcPjFOlBCXT","Chinh phục 3000 từ vựng tiếng Anh","58 video","#1D4ED8"),
("PLLgVEkII1ygdO7xJbfza8XpfNqTOICZJm","Luyện nghe và chép chính tả","44 video","#6D28B8"),
("PLLgVEkII1ygexQqGdLmNzLqJlRhOJc_Ng","Luyện nói và chỉnh phát âm","215 video","#0E7C86"),
("PLLgVEkII1ygcDsBaFbus2dvKSZT-Swq6L","Giao tiếp công việc","23 video","#C2410C"),
("PLLgVEkII1ygfl1Hkv001Yhcnz8PVKUO8K","Luyện nghe và học từ vựng","14 video","#1D4ED8"),
("PLLgVEkII1ygeVXNFmX--5JNqUJi09s0G4","Talkshow cùng giáo viên nước ngoài","8 video","#6D28B8"),
("PLLgVEkII1ygeOc4uJ1bigIizaWTiENUDh","Daily English (Shorts)","155 video","#0E7C86")]
import json as _j
RJ=_j.load(open('/home/claude/lt/reels.json'))
def rcard(r):
    n=r[2].replace('Bài ','')
    big=n if r[2].startswith('Bài') else '★'
    return f'<button class="rc" data-fb="{r[0]}" aria-label="{html.escape(r[1])}"><i>{big}</i><span class="rt"><small>{html.escape(r[2])}</small>{html.escape(r[1])}</span><span class="rp">▶ Xem</span></button>'
def rsec(title,sub,items,cls=''):
    return f'<div class="sec"><div class="sec-h"><div><h2 class="sec-t">{title}</h2><p>{sub}</p></div></div><div class="rgrid">'+''.join(rcard(x) for x in items)+'</div></div>'
def vcard(v):
    return f'<button class="vc2" data-yt="{v[0]}" data-tall="1" aria-label="{html.escape(v[1])}"><img loading="lazy" src="https://i.ytimg.com/vi/{v[0]}/hqdefault.jpg" alt=""><span class="pl"></span><span class="tt"><small>{v[2]}</small>{html.escape(v[1])}</span></button>'
def pcard(p):
    return f'<div class="pcard" style="--tc:{p[3]}"><b>{html.escape(p[1])}</b><span>{p[2]} · kênh Lucina English Class</span><div class="drow" style="margin-top:8px"><button class="dbtn o" data-pl="{p[0]}" style="min-height:48px;font-size:15.5px">▶ Xem ngay</button><a class="dbtn g" style="min-height:48px;font-size:15.5px;text-decoration:none" href="https://www.youtube.com/playlist?list={p[0]}" target="_blank" rel="noopener">Mở YouTube</a></div></div>'

# ---- HUB ----
h=head('Luyện tập tiếng Anh miễn phí mỗi ngày · Cô Lucy · Lucina English Class','Từ vựng theo chủ đề, nghe chép chính tả, luyện nghe nói shadowing và chuỗi bài giảng miễn phí của Cô Lucy từ A0 đến B2.','')
h+=hero('Miễn phí · Học mỗi ngày một chút','Luyện tiếng Anh <span>mỗi ngày</span> cùng Cô Lucy','Bốn công cụ miễn phí, học trên điện thoại cũng mượt. Mỗi ngày chỉ cần 10 phút: học từ, nghe chép, nói đuổi theo video.',True)
h+='<div class="wrap"><div class="sec" style="margin-top:36px"><div class="tools">'
tools=[('📚','Từ vựng theo chủ đề','Hình ảnh, phiên âm, giọng Mỹ, mẫu câu, chấm điểm sau mỗi màn. Lộ trình A0 đến B2.','/tu-vung/','#6D28B8','Học từ vựng →'),
('✍️','Nghe chép chính tả','Nghe từng câu rồi gõ lại. Đúng thì sang câu tiếp, sai thì thấy ngay từ nào chưa đúng.','/luyen-tap/nghe-chep/','#0E7C86','Bắt đầu nghe chép →'),
('🗣️','Luyện nghe nói (shadowing)','Nghe người bản xứ rồi nói đuổi theo. Có 4 bước từ dễ đến khó theo phương pháp ALAS.','/luyen-tap/shadowing/','#C2410C','Luyện nói →'),
('🎓','Bài giảng miễn phí của Cô Lucy','Chuỗi bài từ con số 0 lên B2: chữ cái, phát âm, từ loại, ngữ pháp nền tảng.','/luyen-tap/bai-giang/','#1D4ED8','Xem bài giảng →'),
('🧭','Kiểm tra trình độ','Làm bài test 6 phút, biết ngay mình đang ở level nào để chọn lộ trình phù hợp.','https://dangkyhoc.lucinaenglishclass.com/bai-test/','#6D28B8','Làm bài test →'),
('📖','Tài liệu miễn phí','Phát âm, mẫu câu, web luyện tập có chấm điểm. Điền tên và số điện thoại là đọc ngay.','/tai-lieu/','#0E7C86','Nhận tài liệu →')]
for ic,t,p,u,c,g in tools: h+=f'<a class="tool" style="--tc:{c}" href="{u}"><i>{ic}</i><b>{t}</b><p>{p}</p><span class="go">{g}</span></a>'
h+='</div></div>'
h+='<div class="sec"><div class="sec-h"><div><h2 class="sec-t">Mới trên kênh Cô Lucy</h2><p>Chuỗi bài tiếng Anh từ con số 0, học theo thứ tự từ Bài 1.</p></div><a class="chip o" href="/luyen-tap/bai-giang/" style="text-decoration:none">Xem tất cả →</a></div><div class="rgrid">'
for v in [RJ['intro']]+RJ['A'][:3]: h+=rcard(v)
h+='</div></div>'
h+=e4bbox(('📌 Muốn học bài bản, có Cô Lucy dạy và sửa phát âm?','Khóa E4B đi từ A0 đến B2: video Cô Lucy dạy từng bài, luyện nói phản xạ và web thực hành sau mỗi bài.'),'hub')
h+='</div>'+FOOT+'</body></html>'
open(OUT+'index.html','w').write(h)

# ---- BAI GIANG ----
h=head('Bài giảng tiếng Anh miễn phí từ A0 đến B2 · Cô Lucy · Lucina English Class','Chuỗi bài giảng tiếng Anh miễn phí của Cô Lucy: bảng chữ cái, phát âm, từ loại, ngữ pháp nền tảng cho người mất gốc, cập nhật mỗi ngày.','bai-giang/')
h+=hero('Miễn phí · Cập nhật mỗi ngày','Bài giảng <span>miễn phí</span> của Cô Lucy','Chuỗi Cô Lucy Cùng Bạn Từ A0 đến B2 trên fanpage: mỗi bài ngắn gọn, học từ chữ cái, phát âm đến ngữ pháp nền tảng cho người mất gốc.',True)
h+='<div class="wrap"><div class="sec" style="margin-top:36px"><div class="sec-h"><div><h2 class="sec-t">Lộ trình A0 đến B2: học theo thứ tự</h2><p>Bấm vào bài để xem ngay, bắt đầu từ Bài 1. Mỗi bài ngắn, xem xong làm lại bài tập trên web Luyện tập.</p></div><a class="chip o" href="https://www.facebook.com/colucye4b/reels/" target="_blank" rel="noopener" style="text-decoration:none">Fanpage Cô Lucy E4B →</a></div><div class="rgrid">'
h+=rcard(RJ['intro'])
for v in RJ['A']: h+=rcard(v)
h+='</div><p class="lt-note" style="margin-top:16px">Bài mới được đăng thêm trên fanpage Cô Lucy E4B. Bấm nút Fanpage ở trên để xem các bài mới nhất.</p></div>'
h+=rsec('Phát âm theo mặt chữ','Nhìn chữ là biết đọc: 44 âm IPA, quy tắc chữ A, chữ E câm.',RJ['B'])
h+=rsec('Từ vựng theo chủ đề','10 từ vựng và 10 câu ví dụ mỗi video.',RJ['C'])
h+=rsec('Câu tiếng Anh mỗi ngày','Mẫu câu giao tiếp đời sống, nghe và nói lại theo Cô Lucy.',RJ['D'])
h+='<div class="sec"><div class="sec-h"><div><h2 class="sec-t">Học thêm với danh sách phát trên YouTube</h2><p>Phát âm, ngữ pháp, từ vựng, luyện nghe và luyện nói. Chọn danh sách phát rồi xem ngay tại đây.</p></div></div><div class="pgrid">'
for p in PL: h+=pcard(p)
h+='</div></div>'
h+=e4bbox(('📌 Học theo lộ trình có Cô Lucy dẫn từng bước','Trong khóa E4B, mỗi bài có video dạy chi tiết, bài tập nói phản xạ và web luyện tập có chấm điểm, đi từ A0 đến B2.'),'bai-giang')
h+='</div>'+FOOT+'</body></html>'
open(OUT+'bai-giang/index.html','w').write(h)

# ---- SHADOWING ----
h=head('Luyện nghe nói shadowing miễn phí · Nghe câu mẫu, nói đuổi, ghi âm so sánh · Cô Lucy','Công cụ shadowing miễn phí: nghe câu mẫu giọng Mỹ, nói đuổi theo, ghi âm giọng mình và so sánh. 252 câu từ A0 đến B2 theo 4 bước ALAS của Cô Lucy.','shadowing/')
h+=hero('Miễn phí · 10 phút mỗi ngày','Luyện nghe nói <span>shadowing</span>','Nghe một câu, nói đuổi theo ngay, rồi ghi âm giọng mình để so với bản gốc. Chọn cấp độ, chọn chủ đề và bắt đầu.',True)
h+='<div class="wrap"><div class="sec" style="margin-top:30px"><div class="shd" id="shd"></div></div>'
h+='<div class="sec"><div class="sec-h"><div><h2 class="sec-t">Shadowing là gì? 4 bước theo ALAS</h2><p>Làm lần lượt từ bước 1 cho mỗi chủ đề.</p></div></div><div class="steps4">'
for n,t,p in [('BƯỚC 1','Nghe hiểu','Đọc nghĩa tiếng Việt, nghe cả câu một lượt. Chưa cần nói.'),('BƯỚC 2','Bắt chước','Bật "Dừng sau mỗi câu". Nghe một câu rồi nói lại y hệt về âm, chỗ nhấn và ngữ điệu.'),('BƯỚC 3','Tái tạo','Bật "Nói đuổi": nói cùng lúc, chậm hơn người đọc một nhịp. Tắt phụ đề đi.'),('BƯỚC 4','Cá nhân hóa','Ghi âm giọng mình, nghe lại và so với bản gốc. Sau đó đổi từ của bạn vào câu mẫu.')]:
    h+=f'<div><em>{n}</em><b>{t}</b><p>{p}</p></div>'
h+='</div></div>'
import sys;sys.path.insert(0,'/home/claude/lt')
from voabbc import VA,VB,VC
def ycard(vid,t,sub,tag,num=None):
    return f'<button class="yc" data-yt="{vid}" aria-label="{html.escape(t)}"><span class="th"><img loading="lazy" src="https://i.ytimg.com/vi/{vid}/mqdefault.jpg" alt=""><span class="pl"></span></span><span class="yt"><small>{html.escape(sub)}</small>{html.escape(t)}</span></button>'
def plbtn(pl,label):
    return f'<div class="drow" style="margin-top:14px"><button class="dbtn o" data-pl="{pl}" style="min-height:48px;font-size:15.5px">▶ Phát cả danh sách</button><a class="dbtn g" style="min-height:48px;font-size:15.5px;text-decoration:none" href="https://www.youtube.com/playlist?list={pl}" target="_blank" rel="noopener">{label}</a></div>'
h+='<div class="sec"><div class="sec-h"><div><h2 class="sec-t">Shadowing cùng VOA: Let\'s Learn English</h2><p>Chuỗi hội thoại chậm, có hình minh họa của VOA Learning English. Level 1 dễ nhất: học theo thứ tự từ Bài 1.</p></div></div>'
h+='<div class="seg vseg" data-vs><button class="on" data-vt="v1">Level 1 · '+str(len(VA))+' bài</button><button data-vt="v2">Level 2 · '+str(len(VB))+' bài</button></div>'
h+='<div class="ygrid vtab" id="v1">'+''.join(ycard(v[1],v[2],'Level 1 · Bài '+v[0],'',v[0]) for v in VA)+'</div>'
h+='<div class="ygrid vtab" id="v2" hidden>'+''.join(ycard(v[1],v[2],'Level 2 · Bài '+v[0],'',v[0]) for v in VB)+'</div>'
h+=plbtn('PLd9hCvj34W5it4a-RMzhlwNJ-edf5HU3Q','Mở trên YouTube')+'<p class="lt-note" style="margin-top:12px">Nguồn video: VOA Learning English trên YouTube.</p></div>'
h+='<div class="sec"><div class="sec-h"><div><h2 class="sec-t">Shadowing cùng BBC Learning English: Hằng ngày</h2><p>Chủ đề đời sống hằng ngày: thói quen, đồ ăn, công việc, bạn bè. Nghe người Anh nói tự nhiên rồi nói đuổi theo.</p></div></div><div class="ygrid">'
h+=''.join(ycard(v[0],v[1],v[2],'') for v in VC)
h+='</div>'+plbtn('PLcetZ6gSk968C_wAbx0wljnY1gJlNtDrT','Mở trên YouTube')+'<p class="lt-note" style="margin-top:12px">Nguồn video: BBC Learning English trên YouTube.</p></div>'
RA=[('KfVfjL8-R-0','Buổi sáng của mình (My Morning Routine)','9 phút · Dễ'),('fSweEs7E0yQ','Chào và tạm biệt: ôm hay bắt tay?','3 phút · Dễ'),('ZcZWKvH_EBs','Nâng ly và chúc mừng (Toasts and Cheers)','4 phút · Dễ'),('WUpd84_F4x4','Cách giới thiệu một người','5 phút · Dễ'),('RyCXAYBi9HU','Phát âm các từ WH: what, why, which','3 phút · Phát âm'),('iAuV7P4tfSQ','Thành ngữ "Back Burner"','6 phút · Thành ngữ'),('W6vhBAWeZcQ','Học số đếm qua hội thoại','10 phút · Hội thoại'),('Y3JXWNMGRDY','Hội thoại tiếng Anh thực tế','8 phút · Hội thoại'),('MSJsxrvIhHA','Hội thoại ở Colorado','7 phút · Hội thoại'),('iCWk2D-dnU4','Hội thoại đời thực: vùng núi Colorado','9 phút · Hội thoại'),('QHAs5UbVl4U','Phân tích hội thoại: Last Time Here','9 phút · Hội thoại'),('X-hs2G33Kvc','Thành ngữ và nuốt âm trong hội thoại thật','10 phút · Khó hơn')]
TE=[('UNP03fDSj1U','Try something new for 30 days · Matt Cutts','3 phút · Dễ nghe'),('H14bBuluwB8','Grit · Angela Duckworth','6 phút · Dễ nghe'),('eIho2S0ZahI','How to speak so that people want to listen · Julian Treasure','10 phút · Luyện giọng'),('R1vskiVDwl4','10 ways to have a better conversation · Celeste Headlee','12 phút · Giao tiếp'),('fLJsdqxnZb0','The happy secret to better work · Shawn Achor','12 phút · Vui, dễ theo'),('RcGyVTAoXEU','How to make stress your friend · Kelly McGonigal','14 phút · Đời sống'),('arj7oStGLkU','Inside the mind of a master procrastinator · Tim Urban','14 phút · Hài hước'),('qp0HIF3SfI4','How great leaders inspire action · Simon Sinek','18 phút · Công việc'),('rrkrvAUbU9Y','The puzzle of motivation · Dan Pink','18 phút · Công việc'),('c0KYU2j0TM4','The power of introverts · Susan Cain','19 phút · Nâng cao'),('iCvmsMzlF7o','The power of vulnerability · Brené Brown','20 phút · Nâng cao'),('Ks-_Mh1QhMc','Your body language may shape who you are · Amy Cuddy','21 phút · Nâng cao')]
h+='<div class="sec"><div class="sec-h"><div><h2 class="sec-t">Shadowing cùng Rachel\'s English: giọng Mỹ chuẩn</h2><p>Rachel nói rõ, chậm và tách từng chỗ nhấn âm. Mỗi video chọn một đoạn 30 giây, nghe rồi nói đuổi theo, lặp lại 3 lần.</p></div></div><div class="ygrid">'
h+=''.join(ycard(v[0],v[1],v[2],'') for v in RA)
h+='</div>'+plbtn('PLrqHrGoMJdTQHLIkaW-L89_RXbt4FZliI','Mở trên YouTube')+'<p class="lt-note" style="margin-top:12px">Nguồn video: Rachel\'s English trên YouTube.</p></div>'
h+='<div class="sec"><div class="sec-h"><div><h2 class="sec-t">Shadowing cùng TED Talks: nói thuyết phục</h2><p>Bài nói có phụ đề tiếng Anh. Đừng shadow cả bài: chọn một đoạn 1 phút ở đầu bài, học theo nhịp nói, chỗ ngắt và cách nhấn ý.</p></div></div><div class="ygrid">'
h+=''.join(ycard(v[0],v[1],v[2],'') for v in TE)
h+='</div><p class="lt-note" style="margin-top:12px">Nguồn video: TED và TED-Ed trên YouTube. Bật phụ đề CC tiếng Anh để theo dõi.</p></div>'
h+=rsec('Shadowing 100 ngày cùng Cô Lucy','Mỗi ngày một đoạn hội thoại ngắn: nghe toàn bài rồi học từng câu. Xem trên fanpage Cô Lucy E4B.',RJ['D'])
h+='<div class="sec"><div class="tools" style="grid-template-columns:repeat(2,minmax(0,1fr))"><a class="tool" style="--tc:#0E7C86" href="/luyen-tap/nghe-chep/"><i>✍️</i><b>Luyện nghe chép chính tả</b><p>Nghe từng câu rồi gõ lại để luyện tai và chính tả.</p><span class="go">Làm bài →</span></a><a class="tool" style="--tc:#6D28B8" href="/tu-vung/"><i>📚</i><b>Học từ vựng theo chủ đề</b><p>Học từ và mẫu câu trước, nói đuổi sẽ dễ hơn nhiều.</p><span class="go">Học từ vựng →</span></a></div></div>'
h+=e4bbox(('📌 Muốn được Cô Lucy sửa phát âm và luyện nói phản xạ?','Phương pháp ALAS được dùng trong toàn bộ khóa E4B và các lớp của LEC cho hơn 1.000 học viên.'),'shadowing')
h+='</div>'+FOOT
h+='<script>window.DICT='+json.dumps(json.load(open('/home/claude/lt/dict.json')),ensure_ascii=False)+'</script><script src="shadow.js?v=1"></script></body></html>'
open(OUT+'shadowing/index.html','w').write(h)
