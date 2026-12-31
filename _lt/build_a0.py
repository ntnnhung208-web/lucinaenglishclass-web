# Chặng 0 · A0 Khởi Động: bảng chữ cái + số đếm -> tu-vung/a0/*
import re, json, os, hashlib, subprocess, sys
import numpy as np, soundfile as sf
from PIL import Image, ImageDraw, ImageFont
ROOT = '/home/claude/lucinaenglishclass-web/tu-vung'
OUT = ROOT + '/a0'
os.makedirs(OUT + '/a', exist_ok=True); os.makedirs(OUT + '/img', exist_ok=True)
AU = '/tu-vung/a0/a/'; IM = '/tu-vung/a0/img/'

LET = {  # chữ: (cách đọc TTS, IPA, từ ví dụ, nghĩa)
 'A': ('ay', '/eɪ/', 'apple', 'quả táo'), 'B': ('bee', '/biː/', 'banana', 'chuối'), 'C': ('see', '/siː/', 'cat', 'con mèo'),
 'D': ('dee', '/diː/', 'dog', 'con chó'), 'E': ('ee', '/iː/', 'egg', 'quả trứng'), 'F': ('eff', '/ɛf/', 'fish', 'con cá'),
 'G': ('jee', '/dʒiː/', 'girl', 'cô gái'), 'H': ('aitch', '/eɪtʃ/', 'hat', 'cái mũ'), 'I': ('eye', '/aɪ/', 'ice cream', 'kem'),
 'J': ('jay', '/dʒeɪ/', 'juice', 'nước ép'), 'K': ('kay', '/keɪ/', 'key', 'chìa khóa'), 'L': ('el', '/ɛl/', 'lemon', 'quả chanh'),
 'M': ('em', '/ɛm/', 'milk', 'sữa'), 'N': ('en', '/ɛn/', 'nose', 'cái mũi'), 'O': ('oh', '/oʊ/', 'orange', 'quả cam'),
 'P': ('pee', '/piː/', 'pizza', 'bánh pizza'), 'Q': ('cue', '/kjuː/', 'queen', 'nữ hoàng'), 'R': ('are', '/ɑːr/', 'rain', 'cơn mưa'),
 'S': ('ess', '/ɛs/', 'sun', 'mặt trời'), 'T': ('tee', '/tiː/', 'tiger', 'con hổ'), 'U': ('you', '/juː/', 'umbrella', 'cái ô'),
 'V': ('vee', '/viː/', 'violin', 'đàn vi-ô-lông'), 'W': ('double you', '/ˈdʌbəl juː/', 'water', 'nước'), 'X': ('ex', '/ɛks/', 'x-ray', 'chụp X-quang'),
 'Y': ('why', '/waɪ/', 'yellow', 'màu vàng'), 'Z': ('zee', '/ziː/', 'zebra', 'ngựa vằn'),
}
def letters(rng):
    ks = [chr(c) for c in range(ord(rng[0]), ord(rng[1]) + 1)]
    W = [dict(en=k, ipa=LET[k][1], vi=f'chữ {k}, như trong {LET[k][2]} ({LET[k][3]})', tts=LET[k][0], card=('letter', k, LET[k][2])) for k in ks]
    LD = []
    for i, k in enumerate(ks):
        w = LET[k]; nxt = ks[i + 1] if i + 1 < len(ks) else None
        pen = f'{k} for {w[2]}'
        sen = '{' + pen + '}' + (f', {nxt} for {LET[nxt][2]}.' if nxt else '.')
        svi = f'{k} là {w[2]} ({w[3]})' + (f', {nxt} là {LET[nxt][2]} ({LET[nxt][3]}).' if nxt else '.')
        LD.append(dict(pvi=f'{k} như trong {w[2]} ({w[3]})', pen=pen, svi=svi, sen=sen))
    return W, LD

def spell(t): return ', '.join(LET[c][0] for c in t if c in LET)
NUM = {
 0: ('zero', '/ˈzɪroʊ/'), 1: ('one', '/wʌn/'), 2: ('two', '/tuː/'), 3: ('three', '/θriː/'), 4: ('four', '/fɔːr/'), 5: ('five', '/faɪv/'),
 6: ('six', '/sɪks/'), 7: ('seven', '/ˈsɛvən/'), 8: ('eight', '/eɪt/'), 9: ('nine', '/naɪn/'), 10: ('ten', '/tɛn/'),
 11: ('eleven', '/ɪˈlɛvən/'), 12: ('twelve', '/twɛlv/'), 13: ('thirteen', '/ˌθɜːrˈtiːn/'), 14: ('fourteen', '/ˌfɔːrˈtiːn/'),
 15: ('fifteen', '/ˌfɪfˈtiːn/'), 16: ('sixteen', '/ˌsɪksˈtiːn/'), 17: ('seventeen', '/ˌsɛvənˈtiːn/'), 18: ('eighteen', '/ˌeɪˈtiːn/'),
 19: ('nineteen', '/ˌnaɪnˈtiːn/'), 20: ('twenty', '/ˈtwɛnti/'), 30: ('thirty', '/ˈθɜːrti/'), 40: ('forty', '/ˈfɔːrti/'),
 50: ('fifty', '/ˈfɪfti/'), 60: ('sixty', '/ˈsɪksti/'), 70: ('seventy', '/ˈsɛvənti/'), 80: ('eighty', '/ˈeɪti/'),
 90: ('ninety', '/ˈnaɪnti/'), 100: ('one hundred', '/wʌn ˈhʌndrəd/'), 1000: ('one thousand', '/wʌn ˈθaʊzənd/'),
}
def nums(ns):
    return [dict(en=NUM[n][0], ipa=NUM[n][1], vi=f'số {n:,}'.replace(',', '.'), tts=NUM[n][0], card=('num', f'{n:,}'.replace(',', '.'), NUM[n][0])) for n in ns]
def ld(rows):
    return [dict(pvi=a, pen=b, svi=c, sen=d) for a, b, c, d in rows]
def ex(vi, en, tts=None): return dict(vi=vi, en=en, tts=tts)

LESSONS = [
 dict(slug='bang-chu-cai-a-m', en='The Alphabet A–M', vi='Bảng chữ cái A–M', goals=['Đọc đúng tên 13 chữ cái đầu tiên', 'Đánh vần được tên của bạn'],
      WL=letters('AM'),
      ST=[dict(name='Hỏi cách đánh vần', pat='How do you spell your name?', vn='Tên bạn đánh vần thế nào?', ex=[
          ex('Tên bạn đánh vần thế nào?', '{How do you spell your name?}'),
          ex('L-U-C-Y.', 'L-U-C-Y.', spell('LUCY')),
          ex('Bạn đánh vần chữ đó được không?', '{Can you spell that,} please?')])]),
 dict(slug='bang-chu-cai-n-z', en='The Alphabet N–Z', vi='Bảng chữ cái N–Z', goals=['Đọc đúng tên 13 chữ cái còn lại', 'Đánh vần tên và địa chỉ email'],
      WL=letters('NZ'),
      ST=[dict(name='Đánh vần từ', pat='How do you spell + từ?', vn='Từ … đánh vần thế nào?', ex=[
          ex('Từ "apple" đánh vần thế nào?', '{How do you spell} "apple"?'),
          ex('A-P-P-L-E.', 'A-P-P-L-E.', spell('APPLE')),
          ex('Tên mình là Nam: N-A-M.', 'My name is Nam: N-A-M.', 'My name is Nam: ' + spell('NAM') + '.')])]),
 dict(slug='so-dem-0-10', en='Numbers 0–10', vi='Số đếm 0–10', goals=['Đọc và nghe hiểu các số từ 0 đến 10', 'Nói số lượng đồ vật, đọc số điện thoại'],
      W=nums(range(0, 11)),
      LD=ld([('một con mèo', 'one cat', 'Tôi có một con mèo.', 'I have {one cat}.'),
             ('hai con chó', 'two dogs', 'Cô ấy có hai con chó.', 'She has {two dogs}.'),
             ('ba quả táo', 'three apples', 'Tôi muốn ba quả táo.', 'I want {three apples}.'),
             ('bốn quyển sách', 'four books', 'Có bốn quyển sách trên bàn.', 'There are {four books} on the table.'),
             ('năm cây bút', 'five pens', 'Tôi cần năm cây bút.', 'I need {five pens}.'),
             ('sáu quả trứng', 'six eggs', 'Chúng tôi cần sáu quả trứng.', 'We need {six eggs}.'),
             ('bảy ngày', 'seven days', 'Một tuần có bảy ngày.', 'There are {seven days} in a week.'),
             ('tám tiếng', 'eight hours', 'Tôi làm việc tám tiếng một ngày.', 'I work {eight hours} a day.'),
             ('chín học sinh', 'nine students', 'Có chín học sinh ở đây.', 'There are {nine students} here.'),
             ('mười ngón tay', 'ten fingers', 'Tôi có mười ngón tay.', 'I have {ten fingers}.')]),
      ST=[dict(name='Hỏi số lượng', pat='How many + danh từ + do you have?', vn='Bạn có bao nhiêu …?', ex=[
              ex('Bạn có bao nhiêu con mèo?', '{How many cats} do you have?'),
              ex('Mình có hai con mèo.', 'I have {two cats}.'),
              ex('Có bao nhiêu quyển sách?', '{How many books} are there?')]),
          dict(name='Đọc số điện thoại', pat="What's your phone number?", vn='Số điện thoại của bạn là gì?', ex=[
              ex('Số điện thoại của bạn là gì?', "{What's your phone number?}"),
              ex('Số mình là 0-9-1-2-3-4-5-6-7-8.', "It's zero nine one two three four five six seven eight.")])]),
 dict(slug='so-dem-11-20', en='Numbers 11–20', vi='Số đếm 11–20', goals=['Đọc và nghe hiểu các số từ 11 đến 20', 'Nói tuổi và nói giờ'],
      W=nums(range(11, 21)),
      LD=ld([('mười hai tháng', 'twelve months', 'Một năm có mười hai tháng.', 'There are {twelve months} in a year.'),
             ('mười ba học sinh', 'thirteen students', 'Lớp có mười ba học sinh.', 'The class has {thirteen students}.'),
             ('mười bốn ngày', 'fourteen days', 'Tôi nghỉ mười bốn ngày.', 'I have {fourteen days} off.'),
             ('mười lăm phút', 'fifteen minutes', 'Chờ mười lăm phút nhé.', 'Please wait {fifteen minutes}.'),
             ('mười sáu tuổi', 'sixteen years old', 'Em gái tôi mười sáu tuổi.', 'My sister is {sixteen years old}.'),
             ('mười bảy tầng', 'seventeen floors', 'Tòa nhà có mười bảy tầng.', 'The building has {seventeen floors}.'),
             ('mười tám người', 'eighteen people', 'Có mười tám người trong phòng.', 'There are {eighteen people} in the room.'),
             ('hai mươi đô la', 'twenty dollars', 'Cái áo này giá hai mươi đô la.', 'This shirt is {twenty dollars}.')]),
      ST=[dict(name='Nói tuổi', pat="I'm + số + years old.", vn='Mình … tuổi.', ex=[
              ex('Bạn bao nhiêu tuổi?', '{How old are you?}'),
              ex('Mình mười lăm tuổi.', "{I'm fifteen} years old."),
              ex('Em gái mình mười tám tuổi.', 'My sister is {eighteen.}')]),
          dict(name='Nói giờ tròn', pat="It's + số + o'clock.", vn='Bây giờ là … giờ.', ex=[
              ex('Mấy giờ rồi?', '{What time is it?}'),
              ex('Bây giờ là mười một giờ.', "{It's eleven} o'clock."),
              ex('Bây giờ là mười hai giờ.', "It's twelve o'clock.")])]),
 dict(slug='so-tron-chuc-tram-nghin', en='Tens, Hundreds & Thousands', vi='Số tròn chục, trăm, nghìn', goals=['Đọc và nghe hiểu 30, 40 … 100, 1.000', 'Phân biệt thirteen và thirty', 'Hỏi và nói giá tiền'],
      W=nums([30, 40, 50, 60, 70, 80, 90, 100, 1000]),
      LD=ld([('ba mươi phút', 'thirty minutes', 'Mình đợi ba mươi phút.', 'I waited {thirty minutes}.'),
             ('bốn mươi người', 'forty people', 'Có bốn mươi người ở đây.', 'There are {forty people} here.'),
             ('năm mươi đô la', 'fifty dollars', 'Cái này giá năm mươi đô la.', 'It costs {fifty dollars}.'),
             ('sáu mươi giây', 'sixty seconds', 'Một phút có sáu mươi giây.', 'A minute has {sixty seconds}.'),
             ('bảy mươi tuổi', 'seventy years old', 'Ông tôi bảy mươi tuổi.', 'My grandfather is {seventy years old}.'),
             ('tám mươi phần trăm', 'eighty percent', 'Mình xong tám mươi phần trăm rồi.', "I'm {eighty percent} done."),
             ('chín mươi ngày', 'ninety days', 'Khóa học kéo dài chín mươi ngày.', 'The course is {ninety days} long.'),
             ('một trăm đô la', 'one hundred dollars', 'Vé giá một trăm đô la.', 'The ticket is {one hundred dollars}.'),
             ('một nghìn người', 'one thousand people', 'Có một nghìn người đến.', '{One thousand people} came.')]),
      ST=[dict(name='Hỏi giá', pat='How much is it? — It\'s + số + dollars.', vn='Cái này giá bao nhiêu?', ex=[
              ex('Cái này giá bao nhiêu?', '{How much is it?}'),
              ex('Giá năm mươi đô la.', "It's {fifty dollars}."),
              ex('Giá một trăm đô la.', "It's {one hundred dollars}.")]),
          dict(name='Số ghép 21–99', pat='chục + gạch nối + đơn vị', vn='twenty-one, thirty-five, ninety-nine', ex=[
              ex('21', 'twenty-one'), ex('35', 'thirty-five'), ex('99', 'ninety-nine')]),
          dict(name='Phân biệt -teen và -ty', pat='thirTEEN (nhấn cuối) ≠ THIRty (nhấn đầu)', vn='13 và 30 nghe rất giống nhau', ex=[
              ex('13 hay 30?', 'thirteen / thirty', 'thirteen. thirty.'),
              ex('Mình mười lăm tuổi, không phải năm mươi.', "I'm {fifteen,} not {fifty.}")])]),
]

# ---------- TTS ----------
from kokoro_onnx import Kokoro
K = Kokoro('/home/claude/tts/kokoro-v1.0.onnx', '/home/claude/tts/voices-v1.0.bin')
VO = {'f': 'af_heart', 'm': 'am_adam'}
def clean(t): return t.replace('{', '').replace('}', '')
def aid(text): return 'w' + hashlib.md5(text.encode()).hexdigest()[:10]
made = {}
def tts(text, kind='s'):
    h = aid(text)
    if h in made: return AU + h
    for v, vn in VO.items():
        p = f'{OUT}/a/{h}_{v}.mp3'
        if not os.path.exists(p):
            sp = 0.82 if kind == 'w' else 0.9
            a, sr = K.create(text, voice=vn, speed=sp, lang='en-us')
            a = np.concatenate([a, np.zeros(int(sr * .05), dtype=a.dtype)])
            sf.write('/tmp/_t.wav', a, sr)
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/_t.wav', '-af',
                            'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,loudnorm=I=-18:TP=-2',
                            '-ar', '24000', '-ac', '1', '-b:a', '48k', p], check=True)
    made[h] = 1
    return AU + h

# ---------- ảnh thẻ ----------
FB = '/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf'
FM = '/usr/share/fonts/truetype/google-fonts/Poppins-Medium.ttf'
def card(kind, big, small, path):
    W_, H_ = 640, 480
    im = Image.new('RGB', (W_, H_), '#F5EEFF'); d = ImageDraw.Draw(im)
    for y in range(H_):
        t = y / H_; d.line([(0, y), (W_, y)], fill=(int(245 - 20 * t), int(238 - 28 * t), int(255 - 8 * t)))
    d.rounded_rectangle([24, 24, W_ - 24, H_ - 24], 36, fill='#FFFFFF', outline='#D9C7F5', width=4)
    if kind == 'letter':
        f = ImageFont.truetype(FB, 230); t = big + big.lower()
        w = d.textlength(t, font=f); d.text(((W_ - w) / 2, 50), t, font=f, fill='#5B21B6')
        f2 = ImageFont.truetype(FM, 52); w2 = d.textlength(small, font=f2); d.text(((W_ - w2) / 2, 345), small, font=f2, fill='#EA6A0A')
    else:
        sz = 230 if len(big) <= 2 else 190 if len(big) <= 3 else 150
        f = ImageFont.truetype(FB, sz); w = d.textlength(big, font=f); d.text(((W_ - w) / 2, 40), big, font=f, fill='#5B21B6')
        f2 = ImageFont.truetype(FM, 54); w2 = d.textlength(small, font=f2); d.text(((W_ - w2) / 2, 345), small, font=f2, fill='#EA6A0A')
    im.save(path, quality=86)

def build_card(c):
    kind, big, small = c
    fn = 'c' + hashlib.md5((kind + big + small).encode()).hexdigest()[:10] + '.jpg'
    p = f'{OUT}/img/{fn}'
    if not os.path.exists(p): card(kind, big, small, p)
    return IM + fn

# ---------- dựng dữ liệu bài ----------
lessons = []
for i, L in enumerate(LESSONS):
    if 'WL' in L: Wd, LDd = L['WL']
    else: Wd, LDd = L['W'], L['LD']
    W = [dict(en=w['en'], ipa=w['ipa'], vi=w['vi'], a=tts(w['tts'], 'w'), img=build_card(w['card'])) for w in Wd]
    LD = []
    for x in LDd:
        LD.append(dict(pvi=x['pvi'], pen=x['pen'], svi=x['svi'], sen=x['sen'], ap=tts(x['pen']), as_=tts(clean(x['sen']))))
    ST = [dict(name=s['name'], pat=s['pat'], vn=s['vn'], ex=[dict(vi=e['vi'], en=e['en'], a=tts(e['tts'] or clean(e['en']))) for e in s['ex']]) for s in L['ST']]
    lessons.append(dict(i=i + 1, n=i + 1, en=L['en'], vi=L['vi'], slug=L['slug'], goals=L['goals'], W=W, LD=LD, ST=ST))
print('audio ids', len(made))

# ---------- trang bài ----------
tpl = open(ROOT + '/a1/chao-hoi/index.html').read()
i0 = tpl.find('window.TV='); old, end = json.JSONDecoder().raw_decode(tpl[i0 + 10:]); end += i0 + 10
meta = dict(lv='a0', lvname='Chặng 0 · A0', lvsub='Khởi Động', stage='Chặng 0', st=0, c='#059669', free=5)
for k, le in enumerate(lessons):
    d = dict(**meta, prev=lessons[k - 1]['slug'] if k else None, next=lessons[k + 1]['slug'] if k + 1 < len(lessons) else None,
             nextName=lessons[k + 1]['vi'] if k + 1 < len(lessons) else None, total=len(lessons), **le)
    page = tpl[:i0] + 'window.TV=' + json.dumps(d, ensure_ascii=False).replace('</', '<\\/') + tpl[end:]
    ot = 'Greetings – Từ vựng chào hỏi & làm quen | Chặng 1 · A1 · Lucina English Class'
    nt = f'{le["en"]} – {le["vi"]} | Chặng 0 · A0 · Lucina English Class'
    od = re.search(r'name="description" content="([^"]*)"', page).group(1)
    nd = f'Học {len(le["W"])} từ, {len(le["ST"])} mẫu câu và {len(le["LD"])} câu tiếng Anh: {le["vi"].lower()} (Chặng 0 · A0 Khởi Động): hình ảnh, phiên âm, giọng đọc Mỹ nam/nữ, bài luyện có chấm điểm. Miễn phí cùng Cô Lucy.'
    page = page.replace(ot, nt).replace(od, nd.replace('"', '&quot;'))
    p = f'{ROOT}/a0/{le["slug"]}'; os.makedirs(p, exist_ok=True); open(p + '/index.html', 'w').write(page)

# ---------- hub ----------
hs = open(ROOT + '/index.html').read()
j0 = hs.find('window.HUB='); H, e2 = json.JSONDecoder().raw_decode(hs[j0 + 11:]); e2 += j0 + 11
H['levels'] = [l for l in H['levels'] if l['k'] != 'a0']
H['levels'].insert(0, dict(k='a0', name='Chặng 0 · A0', sub='Khởi Động', stage='Chặng 0', c='#059669', free=5,
    lessons=[dict(i=x['i'], en=x['en'], vi=x['vi'], slug=x['slug'], w=len(x['W']), s=len(x['LD']) + sum(len(t['ex']) for t in x['ST'])) for x in lessons]))
hs = hs[:j0] + 'window.HUB=' + json.dumps(H, ensure_ascii=False).replace('</', '<\\/') + hs[e2:]
open(ROOT + '/index.html', 'w').write(hs)
print('ok', [(x['slug'], len(x['W']), len(x['LD']), sum(len(t['ex']) for t in x['ST'])) for x in lessons])
