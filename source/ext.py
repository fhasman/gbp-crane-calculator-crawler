"""Capacity tables of Kobelco SL6000 and Demag CC 2400-1 -> cells.json. Values exactly as printed. Usage: ext.py KOBELCO.pdf DEMAG.pdf OUT
Cell: crane, cond, boom, [jib, ang], slr/slw where printed, cwt, R, t, mark, page"""
import pdfplumber,sys,json,re
cells=[];log=[];extra={}
num=lambda s:float(s.replace(',','.'))
def kob(path):
    MB={26:[('HD','STD'),('LG','STD')],27:[('SB','STD')],42:[('HD','HL'),('LG','HL')],43:[('SB','HL')],60:[('HD','SHL'),]*3+[('LG','SHL')],62:[('SB','SHL')]*2}
    LJ={**{n:'STD' for n in(28,29,30)},**{n:'HL' for n in(44,45,46)},**{n:'SHL' for n in(63,64,65,66,67)}}
    V=re.compile(r'^(?:([\d.]+) ?m ?/ ?)?(\d+(?:\.\d+)?)$')
    def put(base,R,s,pg):
        s=re.sub(r'\s+',' ',s or '').strip()
        if not s: return 0
        if s=='11.8 m/280.' and pg==62: s='11.8 m/280.0'   # last digit is clipped by the grid line; poppler reads it whole
        m=V.match(s)
        if not m: log.append(['kob',pg,R,s]);return 0
        cells.append(dict(crane='sl6000',**base,R=float(m[1]) if m[1] else R,t=m[2],row=R,page=pg));return 1
    with pdfplumber.open(path) as p:
        for n in sorted(list(MB)+list(LJ)):
            pg=p.pages[n-1];T=[t for t in pg.find_tables() if t.bbox[3]-t.bbox[1]>100];T.sort(key=lambda t:(round(t.bbox[1]/60),t.bbox[0]));k=0
            for t in T:
                rows=[[c for c in r] for r in t.extract()]
                if n in MB:
                    if any('Jib Length' in str(c) for r in rows[:3] for c in r): continue
                    base,sl=MB[n][k];k+=1;rows=rows[next(i for i,r in enumerate(rows) if any(re.match(r'^\d+\.\d',c or '') for c in r[1:-1]) and 'Boom' in (r[0] or '')):];h=[(re.search(r'\d+\.\d',c or '') or [None])[0] for c in rows[0]];pal=[None]*len(h)
                    if n==62: pal=rows[2]
                    booms=[];last=None
                    for c in h: last=c or last;booms.append(last)
                    ntab=k
                    for r in rows[1:]:
                        if r[0]=='Reeves':
                            last=None
                            for i in range(1,len(r)-1):
                                last=r[i] or last;extra[f'sl6000|{base}|{sl}|{booms[i]}||']=last
                        elif r[0] and re.match(r'^\d+\.\d$',r[0]):
                            if r[-1]!=r[0]: log.append(['kob radius',n,r])
                            for i in range(1,len(r)-1):
                                if not r[i]: continue
                                sr={'11 m':11,'13 m':13,'16 m':16}.get(pal[i]) if n==62 else ([11,13,16][ntab-1] if n==60 and base=='HD' else None)
                                b=dict(cond=base+'-'+sl,boom=float(booms[i]),cwt='180+50')
                                if sl=='SHL': b.update(slr=sr,slw=250)
                                put(b,float(r[0]),r[i],n)
                else:
                    sl=LJ[n];boom=next(c for c in rows[0][2:] if c);jr=rows[1];ar=rows[2];jb=[];last=None
                    for c in jr: last=c if c and re.match(r'^\d+\.\d$',c) else last;jb.append(last)
                    for r in rows[3:]:
                        if r[2]=='Reeves':
                            last=None
                            for i in range(3,len(r)-2): last=r[i] or last;extra[f'sl6000|LJ|{sl}|{boom}|{jb[i]}|']=last
                        elif r[2] and re.match(r'^\d+\.\d$',r[2]):
                            if r[2]!=r[-2]: log.append(['kob radius',n,r])
                            for i in range(3,len(r)-2):
                                if r[i] and not (ar[i] or '').endswith('°'): log.append(['no angle',n,i,r]);continue
                                b=dict(cond='LJ-'+sl,boom=float(boom),jib=float(jb[i]) if jb[i] else None,ang=int((ar[i] or '0')[:-1] or 0),cwt='180+50')
                                if sl=='SHL': b.update(slr=16,slw=130)
                                put(b,float(r[2]),r[i],n)
                        elif any(r[3:]): log.append(['kob row?',n,r])
            pg.close()
def dem(path):
    with pdfplumber.open(path) as p:
        for n in [15,16,17,19,20,21]+list(range(53,61))+list(range(62,78)):
            pg=p.pages[n-1];W=pg.extract_words(x_tolerance=1.5,y_tolerance=2);H=pg.height
            fills=[r for r in pg.rects+pg.curves if r.get('fill') and 15<r['x1']-r['x0']<40 and r['bottom']-r['top']>6 and r['non_stroking_color'] is not None and len(r['non_stroking_color'] if isinstance(r['non_stroking_color'],tuple) else [1])==1]
            col=lambda r:round((r['non_stroking_color'] if not isinstance(r['non_stroking_color'],tuple) else r['non_stroking_color'][0]),2)
            leg={}
            for r in fills:
                s=' '.join(w['text'] for w in W if r['x0']-1<w['x0'] and w['x1']<r['x1']+1 and abs((w['top']+w['bottom']-r['top']-r['bottom'])/2)<4)
                m=re.match(r'^(\d+) t$',s)
                if m and r['top']>250: leg[col(r)]=int(m[1])
            # lines
            for a,b in ([(0,298),(298,600)] if n>=62 else [(0,600)]):
              L=[]
              for w in sorted((w for w in W if a<=CX(w)<b),key=lambda w:(w['top']+w['bottom'])/2):
                y=(w['top']+w['bottom'])/2
                if L and abs(L[-1][0]-y)<3.5: L[-1][1].append(w)
                else: L.append([y,[w]])
              for l in L: l[1].sort(key=lambda w:w['x0'])
              yield_tables(n,pg,L,fills,col,leg,[(a,b)])
            pg.close()
TOK=re.compile(r'^(\d+(?:,\d+)?|-)(\*?)$')
CX=lambda w:(w['x0']+w['x1'])/2
SX={}
def angc(hist):
    for y,ws in reversed(hist):
        a=[CX(w) for w in ws if re.match(r'^[\d°/]+$',w['text']) and '°' in w['text']]
        if len(a)==6: return a
    return []
def yield_tables(n,pg,L,fills,col,leg,halves):
    for a,b in halves:
        head=None;hist=[];ang=None
        for y,ws in L:
            ws=[w for w in ws if a<=CX(w)<b]
            if not ws: continue
            tx=[w['text'] for w in ws]
            if tx[0]=='m' and tx.count('t')>=2 and set(tx)<={'m','t'}:
                xs=[CX(w) for w in ws if w['text']=='t']
                if n>=62:
                    if len(xs)==6: SX.setdefault(a,xs)
                    else: log.append(['used columns of p62',n,len(xs)]);xs=SX[a]
                head=dict(xs=xs,mx=CX(ws[0]),right=tx[-1]=='m');meta=header(n,hist,xs);hist=[];continue
            isrow=head and re.match(r'^\d+(,\d)?$',tx[0]) and abs(CX(ws[0])-head['mx'])<14
            if not isrow: hist.append((y,ws));continue
            R=num(tx[0]);q=ws[1:]
            if head['right']:
                if q[-1]['text']!=tx[0]: log.append(['dem radius',n,tx]);
                q=q[:-1]
            toks=[]
            for w in q:
                if w['text']=='*': toks[-1][1]='*'
                elif w['text'].startswith('*'): toks[-1][1]='*';log.append(['star',n,tx])
                else:
                    m=TOK.match(w['text'])
                    if not m: log.append(['dem tok',n,tx]);continue
                    toks.append([m[1],m[2],w])
            if len(toks)!=len(head['xs']): 
                if n>=53 and len(toks)<2: continue
                log.append(['dem count',n,len(toks),len(head['xs']),tx,round(y,1),[round(CX(w)) for w in ws]]);continue
            for (v,st,w),x,mt in zip(toks,head['xs'],meta):
                if abs(CX(w)-x)>13: log.append(['dem x',n,v,round(CX(w)-x,1)])
                if v=='-': continue
                f=[r for r in fills if r['x0']<=CX(w)<=r['x1'] and r['top']-.5<=y<=r['bottom']+.5]
                c=col(f[-1]) if f else None
                cells.append(dict(crane='cc2400',**mt,R=R,t=v.replace(',','.'),row=R,page=n,mark=st,color=c,wt=leg.get(c) if c is not None else 0,n=len({col(r) for r in f})))
def header(n,hist,xs):
    # nearest labelled boom above each column
    def labels(rx,ws):
        s=[];i=0
        t=ws
        while i<len(t):
            if re.match(r'^\d+(,\d)?$',t[i]['text']) and i+1<len(t) and t[i+1]['text']=='m': s.append((num(t[i]['text']),(t[i]['x0']+t[i+1]['x1'])/2));i+=2
            elif re.match(r'^\d+(,\d)?m$',t[i]['text']): s.append((num(t[i]['text'][:-1]),CX(t[i])));i+=1
            else: i+=1
        return s
    if n in(15,16,17,19,20,21):
        for y,ws in reversed(hist):
            la=[x for x in labels(0,ws) if x[0]>=24]
            if len(la)>=3: break
        out=[]
        if n==15: return [dict(cond='SH',boom=b) for b,_ in la]
        if n==19: return [dict(cond='SH-SL',boom=la[i//2][0],sl=i%2) for i in range(len(xs))]
        if n in(16,17):
            # columns: assign to nearest label; two columns under one label = plain, SGL_S1
            as_=[min(la,key=lambda q:abs(q[1]-x))[0] for x in xs]
            return [dict(cond='LH' if as_[:i].count(b)==0 else 'SGL',boom=b) for i,b in enumerate(as_)]
        as_=[min(la,key=lambda q:abs(q[1]-x))[0] for x in xs];out=[]
        for i,b in enumerate(as_):
            k=as_[:i].count(b);c=as_.count(b)
            out.append(dict(cond=['LH-SL','LH-SL','SGL-SL'][k],boom=b,sl=[0,1,1][k],nc=c))
        return out
    angs=[];lab=None;pair=None
    for y,ws in hist:
        a=[(w['text'],CX(w)) for w in ws if '°' in w['text'] and re.match(r'^[\d°/]+$',w['text'])]
        if len(a)>=3: angs=a
        s=' '.join(w['text'] for w in ws);m=re.search(r'(\d+) m \+ (\d+) m',s)
        if m: pair=(float(m[1]),float(m[2]))
        l=labels(0,ws)
        if len(l)>=2 and l[0][0]>=24: lab=l
        elif len(l)==1 and l[0][0]>=30 and not m: mb=header.__dict__;mb['boom']=l[0][0]
    if n<62:
        return [dict(cond='SW',boom=header.boom,jib=lab[i//3][0],ang=['87/85','75','65'][i%3]) for i in range(len(xs))]
    A=[('87/85',0),('87/85',1),('75',1),('65',1),('55',1),('45',1)]
    if len(xs)!=6: log.append(['swsl cols',n,len(xs)])
    if not pair: log.append(['no pair',n,[' '.join(w['text'] for w in ws) for _,ws in hist]]);pair=(0,0)
    return [dict(cond='SW-SL',boom=pair[0],jib=pair[1],ang=a,sl=s) for a,s in A]
kob(sys.argv[1]);dem(sys.argv[2])
json.dump(dict(cells=cells,reeves=extra,log=log),open(sys.argv[3],'w'))
from collections import Counter
print(len(cells),Counter((c['crane'],c['cond']) for c in cells));print(len(log),Counter(l[0]+str(l[1]) for l in log))
for l in log[:40]: print(str(l)[:260])
d=[c for c in cells if c['crane']=='cc2400'];print(Counter((c['page'],c['color'],c['wt'],c['n']) for c in d if c['page']<22 or c['page'] in(53,62,70)))
print({p:sorted({(c['boom'],c.get('jib')) for c in d if c['page']==p}) for p in range(53,78)})
