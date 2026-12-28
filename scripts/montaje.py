#!/usr/bin/env python3
"""Genera todo lo que se deriva de las películas:
  public/reel/dia-h.mp4, dia-v.mp4   el montaje de la portada (3:2 y 9:16)
  public/reel/dia-h.jpg, dia-v.jpg   un fotograma por plano, en rejilla
  public/media/<pieza>-tira.webp     el color de la película, columna a columna
  public/media/<pieza>-hoja.jpg      40 fotogramas (10x4) para previsualizar
  src/data/dia.json                  duración de cada plano
Uso: python3 scripts/montaje.py   (necesita ffmpeg y Pillow)
Para cambiar el montaje edita scripts/planos.txt."""
import json,subprocess as sp,tempfile,os
from concurrent.futures import ThreadPoolExecutor as P
from PIL import Image
FPS=25
ff=lambda *a:sp.run(['ffmpeg','-nostdin','-v','error','-y',*map(str,a)],check=True)
shots=[l.strip().split('|') for l in open('scripts/planos.txt') if l.strip() and l[0]!='#']
tmp=tempfile.mkdtemp()
def crop(vert_src,out,fx,z,fy):
    W,H=(1080,1920) if vert_src else (1620,1080)
    r=1.5 if out=='h' else 9/16
    w,h=(W,W/r) if W/H<r else (H*r,H)
    w,h=min(W,w)/z,min(H,h)/z
    x=(W-w)*(0.5 if out=='h' else fx); y=(H-h)*fy
    if out=='h' and z>1: x=(W-w)*fx
    return f'crop={int(w)//2*2}:{int(h)//2*2}:{int(x)}:{int(y)}'
SZ={'h':(1296,864),'v':(648,1152)}
def seg(a):
    i,o=a; id,p,s,d,fx,z,fy=shots[i]; n=round(float(d)*FPS)
    f=crop(p in('geles','proteina'),o,float(fx),float(z),float(fy))
    ff('-ss',s,'-i',f'public/video/{p}.mp4','-frames:v',n,'-an','-vf',f'fps={FPS},{f},scale={SZ[o][0]}:{SZ[o][1]}:flags=lanczos,setsar=1','-c:v','libx264','-crf',12,'-preset','veryfast','-pix_fmt','yuv420p',f'{tmp}/{o}{i:02}.mp4')
    ff('-ss',n/FPS*.45,'-i',f'{tmp}/{o}{i:02}.mp4','-frames:v',1,f'{tmp}/{o}{i:02}.png')
    return n
with P(4) as ex: ns=list(ex.map(seg,[(i,o) for o in 'hv' for i in range(len(shots))]))[:len(shots)]
for o,(cw,ch),cols in(('h',(480,320),6),('v',(270,480),7)):
    open(f'{tmp}/{o}.txt','w').write(''.join(f"file '{tmp}/{o}{i:02}.mp4'\n" for i in range(len(shots))))
    ff('-f','concat','-safe',0,'-i',f'{tmp}/{o}.txt','-an','-c:v','libx264','-profile:v','high','-crf',30 if o=='h' else 31,'-preset','slow','-g',12,'-pix_fmt','yuv420p','-movflags','+faststart',f'public/reel/dia-{o}.mp4')
    rows=-(-len(shots)//cols); at=Image.new('RGB',(cols*cw,rows*ch))
    for i in range(len(shots)): at.paste(Image.open(f'{tmp}/{o}{i:02}.png').convert('RGB').resize((cw,ch)),(i%cols*cw,i//cols*ch))
    at.save(f'public/reel/dia-{o}.jpg',quality=72,progressive=True,optimize=True)
    Image.open(f'{tmp}/{o}09.png').convert('RGB').save(f'public/reel/poster-{o}.jpg',quality=78,progressive=True)
json.dump({'fps':FPS,'planos':[{'id':s[0],'pieza':s[1],'n':n} for s,n in zip(shots,ns)]},open('src/data/dia.json','w'),indent=1)
def tira(p):
    dur=float(sp.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'public/video/{p}.mp4']))
    N=900; d=f'{tmp}/{p}.raw'
    ff('-i',f'public/video/{p}.mp4','-an','-vf',f'fps={N/dur},scale=1:48:flags=area','-f','rawvideo','-pix_fmt','rgb24',d)
    b=open(d,'rb').read(); n=len(b)//(48*3)
    im=Image.frombytes('RGB',(48,n),b).transpose(Image.TRANSPOSE)
    im.save(f'public/media/{p}-tira.webp',quality=88)
    v=p in('geles','proteina'); s='144:256' if v else '360:240'
    ff('-i',f'public/video/{p}.mp4','-an','-vf',f'fps={40/dur},scale={s},tile=10x4','-frames:v',1,'-q:v',6,f'public/media/{p}-hoja.jpg')
with P(3) as ex: list(ex.map(tira,['mi-camino','mi-camino-02','geles','proteina','maltodextrina']))
print(sum(ns)/FPS,'s',len(shots),'planos')
