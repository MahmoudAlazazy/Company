from PIL import Image, ImageDraw, ImageFilter
import os
W,H=1200,975
OUT='assets/img/projects'; os.makedirs('/tmp/prev',exist_ok=True)
BLOB=(0,0,0)
def soft_bg(c1,c2,blob):
    img=Image.new('RGB',(W,H),c1); d=ImageDraw.Draw(img)
    for y in range(H):
        t=y/H
        d.line([(0,y),(W,y)],fill=tuple(int(c1[i]+(c2[i]-c1[i])*t) for i in range(3)))
    blobmask=Image.new('L',(W,H),0); bd=ImageDraw.Draw(blobmask)
    bd.ellipse([W*0.12,H*0.05,W*0.95,H*0.98],fill=110)
    blobmask=blobmask.filter(ImageFilter.GaussianBlur(150))
    tint=Image.new('RGB',(W,H),blob)
    img=Image.composite(tint,img,blobmask.point(lambda v:int(v*0.20)))
    pat=Image.new('RGBA',(W,H),(0,0,0,0)); pd=ImageDraw.Draw(pat)
    for x in range(-H,W+H,26): pd.line([(x,0),(x+H,H)],fill=(255,255,255,12),width=8)
    return Image.alpha_composite(img.convert('RGBA'),pat).convert('RGB')
def shadow_layer(size,radius,blur,alpha):
    l=Image.new('L',size,0); ImageDraw.Draw(l).rounded_rectangle([0,0,size[0]-1,size[1]-1],radius,fill=alpha)
    return l.filter(ImageFilter.GaussianBlur(blur))
def place(canvas,obj,x,y,blur=34,alpha=95,dy=22,rad=40):
    sh=Image.new('RGBA',canvas.size,(0,0,0,0))
    s=shadow_layer(obj.size,rad,blur,alpha)
    sh.paste(Image.new('RGBA',obj.size,(30,26,22,255)),(x,y+dy),s)
    canvas=Image.alpha_composite(canvas,sh); canvas.alpha_composite(obj,(x,y)); return canvas
def phone(path,crop,sh):
    im=Image.open(path).convert('RGB')
    if crop: im=im.crop(crop)
    sw=int(sh*im.width/im.height); im=im.resize((sw,sh),Image.LANCZOS)
    bez=13; rad=int(sw*0.13); fw,fh=sw+bez*2,sh+bez*2
    fr=Image.new('RGBA',(fw,fh),(0,0,0,0)); fd=ImageDraw.Draw(fr)
    fd.rounded_rectangle([0,0,fw-1,fh-1],rad,fill=(22,22,26,255))
    mask=Image.new('L',(sw,sh),0); ImageDraw.Draw(mask).rounded_rectangle([0,0,sw-1,sh-1],rad-bez,fill=255)
    fr.paste(im,(bez,bez),mask); return fr
def logo_badge(canvas,logo,size=100,pad=52):
    if not logo or not os.path.exists(logo): return canvas
    lg=Image.open(logo).convert('RGBA'); inner=int(size*0.60); lg.thumbnail((inner,inner),Image.LANCZOS)
    tile=Image.new('RGBA',(size,size),(0,0,0,0)); ImageDraw.Draw(tile).rounded_rectangle([0,0,size-1,size-1],int(size*0.26),fill=(255,255,255,255))
    tile.alpha_composite(lg,((size-lg.width)//2,(size-lg.height)//2))
    return place(canvas,tile,W-size-pad,H-size-pad,blur=16,alpha=70,dy=8,rad=26)
def build(name,screen,crop,logo,bg1,bg2,blob,ph=800):
    c=soft_bg(bg1,bg2,blob).convert('RGBA'); p=phone(screen,crop,ph)
    c=place(c,p,(W-p.width)//2,(H-p.height)//2); c=logo_badge(c,logo)
    o=c.convert('RGB'); o.save(f'{OUT}/{name}.webp','WEBP',quality=91,method=6); o.save(f'/tmp/prev/{name}.png'); print('ok',name)
FONT='/usr/share/fonts/truetype/noto/NotoSansArabic-Bold.ttf'
def build_tile(name,logo,name_ar,bg1,bg2,blob,tile=430,textcol=(30,24,40)):
    c=soft_bg(bg1,bg2,blob).convert('RGBA')
    t=Image.new('RGBA',(tile,tile),(0,0,0,0)); ImageDraw.Draw(t).rounded_rectangle([0,0,tile-1,tile-1],int(tile*0.24),fill=(255,255,255,255))
    lg=Image.open(logo).convert('RGBA'); lg.thumbnail((int(tile*0.66),int(tile*0.66)),Image.LANCZOS)
    t.alpha_composite(lg,((tile-lg.width)//2,(tile-lg.height)//2))
    x=(W-tile)//2; y=int(H*0.5-tile*0.62)
    c=place(c,t,x,y,blur=36,alpha=85,dy=20,rad=int(tile*0.24))
    d=ImageDraw.Draw(c)
    from PIL import ImageFont
    f=ImageFont.truetype(FONT,66)
    bbox=d.textbbox((0,0),name_ar,font=f,direction='rtl',language='ar')
    tw=bbox[2]-bbox[0]
    d.text(((W-tw)//2-bbox[0],y+tile+70),name_ar,font=f,fill=textcol+(255,),direction='rtl',language='ar')
    o=c.convert('RGB'); o.save(f'{OUT}/{name}.webp','WEBP',quality=91,method=6); o.save(f'/tmp/prev/{name}.png'); print('ok',name)
L='/downloads/projects/logos'
build('treno','/downloads/play/treno/03.png',(0,80,1080,1920),f'{L}/treno.jpg',(233,243,238),(219,234,227),(28,122,91))
build('treno-vendor','/downloads/projects/treno-vendor/01.png',(0,112,1080,2400),f'{L}/treno-vendor.png',(237,242,248),(223,232,244),(31,78,121))
build('osus-realestate','/downloads/play/osus-realestate/02.png',(556,200,744,672),f'{L}/osus-real-estate.png',(243,238,249),(231,222,246),(91,46,140))
build('osus-jobs','/downloads/play/osus-jobs/01.png',(110,206,355,466),f'{L}/osus-jobs.png',(234,243,242),(219,236,234),(15,107,95))
build('mohtadi','/downloads/play/mohtadi/03.png',(0,120,1080,2400),f'{L}/muhtadi.png',(246,241,231),(237,228,211),(138,106,47))
build('streamix','/tmp/repos/Movie_App/screenshot/screenshot 1.jpg',(0,55,540,1200),f'{L}/streamix.png',(248,237,239),(239,221,226),(140,18,38))
build('fitclub','/tmp/repos/Gym-App/docs/visual-baseline-coach/home/after.png',(0,72,672,1456),None,(248,238,239),(239,224,227),(140,20,32))
build('madar-food','/tmp/repos/Food-Resturant/docs/screens/08-home.png',(0,50,780,1688),None,(251,241,235),(245,229,218),(194,65,12))
build_tile('aoun','assets/img/projects/aoun.png','عون المعلم',(244,239,248),(232,224,246),(91,52,112),(42,22,51))
build_tile('bustrack','assets/img/projects/bustrack.png','توصيلة',(253,242,235),(250,230,217),(233,102,26),(90,51,0))
