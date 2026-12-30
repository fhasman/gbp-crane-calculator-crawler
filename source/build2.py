"""Kobelco SL6000 and Demag CC 2400-1 data files for the calculator, from cells.json (made by ext.py)."""
import json
from collections import defaultdict
D=json.load(open('../new/cells.json'));RV=D['reeves']
def charts(cr):
    G=defaultdict(dict);meta={}
    for c in D['cells']:
        if c['crane']!=cr: continue
        o=dict(cond=c['cond'],boom=c['boom'])
        if cr=='sl6000':
            o['cwt']='180+50'
            if 'jib' in c: o.update(jib=c['jib'],ang=c['ang'])
            if c.get('slr'): o['slr']=c['slr']
            col=c['slw'] if c['cond'].endswith('SHL') else 0
        else:
            sl=c['cond'].endswith('-SL')
            o['cwt']={100:'100+0',120:'120+20',140:'140+40',160:'160+40'}[c['wt']] if not sl and c['cond']!='SW' else '160+40'
            if 'jib' in c:
                st=bool(c.get('mark'));o['jib']=c['jib'];a=c['ang']
                o['ang']=(85 if st else 87)*(c['cond']=='SW')+(87 if st else 85)*(c['cond']!='SW') if a=='87/85' else int(a)
            col=240 if c.get('sl') else 0
        k=json.dumps(o,sort_keys=True);meta.setdefault(k,(o,c['page']));G[k].setdefault(c['R'],{})[col]=(c['t'],c.get('wt'))
    out=[]
    for k,rows in G.items():
        o,p=meta[k];o=dict(o);sl=o['cond'].endswith('-SL') or o['cond'].endswith('SHL');cols=sorted({q for r in rows.values() for q in r})
        jib='jib' in o
        o['mp']=f'PDF {p}'
        if cr=='sl6000':
            b,s=o['cond'].split('-');r=RV.get(f"sl6000|{b}|{s}|{o['boom']}|{o.get('jib','')}|");o['reeve']=['1×'+r]*len(cols)
        o['cols']=cols if sl else [o['jib'] if jib else o['boom']]
        if not sl: del o['jib' if jib else 'boom']
        o['rows']=[[R]+[rows[R].get(q,('',0))[0] for q in cols] for R in sorted(rows)]
        if cr=='cc2400' and sl: o['sw']=[[rows[R].get(q,('',0))[1] or 0 for q in cols] for R in sorted(rows)]
        out.append(o)
    json.dump(out,open(cr+'.charts.json','w'),separators=(',',':'),ensure_ascii=False);print(cr,len(out),sum(1 for o in out for r in o['rows'] for v in r[1:] if v))
charts('sl6000');charts('cc2400')
BR='Brochure';BK='Not in the brochure. Worked back from the load charts: the weight that puts the tipping limit where the charts have it'
W={'boomData':['','assumed']}
sl=dict(id='sl6000',name='Kobelco SL6000',maxT=550,ropeKgPerM=3.85,ropeSingle={},
 fam=dict(kinds=[['HD','Heavy duty','Heavy duty'],['SB','Standard','Standar'],['LG','Long','Panjang'],['LJ','Luffing jib','Luffing jib']],
  sls=[['STD','Standard','Standar'],['HL','HL mast','Mast HL'],['SHL','SHL + pallet','SHL + pallet']],
  cond={f'{k}-{s}':dict(kind=k,sl=s,jib=k=='LJ',mast=s!='STD',ballast=s=='SHL',**({'ref':[k+'-HL',k+'-STD']} if s=='SHL' else {})) for k in('HD','SB','LG','LJ') for s in('STD','HL','SHL')}),
 slRadii=[11,13,16],start=dict(kind='SB',sl='STD',cwt='180+50',boom=48,jib=42,ang=76,slr=13),
 geometry=dict(gauge=8.4,trackLength=10.19,trackWidth=1.5,footX=2.0,footH=2.86,headOffset=1.35,cwtX=-6.49,upperX=-1.0,mastX=-2.7,slmastX=-5.5,jibCg=.42),
 weights=dict(tracks=80,under=20.4,upper=31.1,mast=12.5,slmast=24),
 booms=dict(HD=dict(w0=30,w1=.35,head=1.35),SB=dict(w0=26.7,w1=.419,head=1.52),LG=dict(w0=4.1,w1=.56,head=.48),LJ=dict(w0=26.7,w1=.419,head=1.52)),boomCg=.48,jibLine=dict(w0=6,w1=.33),
 hooks=[dict(max=m,w=w) for m,w in((14,.9),(40,2),(70,3.1),(120,4.5),(200,7.1),(300,9.9),(550,11.7))],
 data=[['geometry.gauge','gauge','m','published',BR+' p. 7: 9.9 m overall less one 1.5 m shoe'],
 ['geometry.trackLength','trackLength','m','published',BR+' p. 6: 424 t at 136 kPa on 1.5 m shoes. The drawing on p. 7 scales to 10.15 m'],
 ['geometry.trackWidth','trackWidth','m','published',BR+' p. 6'],
 ['weights.tracks','tracks','t','assumed','2 × 40 t, from a web search summary of a US spec sheet. I could not open the sheet. Agrees with the 424 t total'],
 ['weights.under','under','t','published',BR+' p. 67: 51.5 t base machine less 31.1 t upper'],
 ['weights.upper','upper','t','published',BR+' p. 67: 32.0 t less 0.9 t connecting device'],
 ['geometry.upperX','upperX','m','assumed','Not published'],
 ['geometry.cwtX','cwtX','m','chart','Scaled from the drawing on p. 7'],
 ['weights.mast','mast','t','published',BR+' p. 67: 64.0 t less 51.5 t'],
 ['geometry.mastX','mastX','m','chart','Scaled from the drawing on p. 7, middle of the mast'],
 ['geometry.footX','footX','m','published',BR+' p. 7'],
 ['boom','boomData','','assumed',BK+'. The 24 m heavy boom agrees with what is left of the 424 t total'],
 ['weights.slmast','slmast','t','assumed',BK],
 ['geometry.slmastX','slmastX','m','assumed','Middle of a 30 m mast with its point at 11 to 16 m']])
cc=dict(id='cc2400',name='Demag CC 2400-1',maxT=400,ropeKgPerM=3.85,ropeSingle={},
 fam=dict(kinds=[['SH','SH','SH'],['LH','SH/LH','SH/LH'],['SGL','SGL_S1','SGL_S1'],['SW','SW luffing jib','SW luffing jib']],
  sls=[['STD','No superlift','Tanpa superlift'],['SL','Superlift','Superlift']],
  cond={**{k:dict(kind=k,sl='STD',jib=k=='SW',mast=False,ballast=False) for k in('SH','LH','SGL','SW')},**{k+'-SL':dict(kind=k,sl='SL',jib=k=='SW',mast=True,ballast=True,ref=[{'SGL':'LH-SL'}.get(k,k+'-SL'),k]) for k in('SH','LH','SGL','SW')}}),
 slRadii=[9,11,13,15],start=dict(kind='SH',sl='STD',cwt='160+40',boom=48,jib=36,ang=75,slr=15),
 above=dict(t=316,en='Above 316 t this crane needs the heavy-duty head HA 400 t and the 400 t sheave set.',id='Di atas 316 t crane ini butuh heavy-duty head HA 400 t dan set sheave 400 t.'),
 geometry=dict(gauge=7.25,trackLength=9.0,trackWidth=1.2,footX=1.9,footH=2.315,headOffset=1.0,cwtX=-5.92,upperX=-1.0,slmastX=-4.5,jibCg=.42),
 weights=dict(tracks=51.8,under=23,upper=41.2,slmast=9),
 booms=dict(SH=dict(w0=10.9,w1=.44),LH=dict(w0=2.8,w1=.411),SGL=dict(w0=-2.7,w1=.529),SW=dict(w0=10.9,w1=.44)),boomCg=.48,jibLine=dict(w0=8,w1=.25),
 hooks=[dict(max=m,w=w,lines=n) for m,w,n in((100,3.5,7),(158,4.2,11),(200,5.0,15),(312,6.4,23),(400,7.4,30))],
 data=[['geometry.gauge','gauge','m','published',BR+' p. 7'],
 ['geometry.trackLength','trackLength','m','chart','Scaled from the drawing on p. 7, wheel centre to wheel centre. 10.25 m overall'],
 ['geometry.trackWidth','trackWidth','m','published',BR+' p. 9, and p. 7: 8.45 m overall less 7.25 m. The p. 7 drawing also prints 1500. 1.0 m and 1.5 m shoes are optional (p. 78): measure your crane'],
 ['weights.tracks','tracks','t','published',BR+' p. 9: 2 × 25.9 t. With 1.2 m shoes'],
 ['weights.under','under','t','published',BR+' p. 9, with jacks and quick-connection'],
 ['weights.upper','upper','t','published',BR+' p. 9, with 3 winches and A-frame'],
 ['geometry.upperX','upperX','m','assumed','Not published'],
 ['geometry.cwtX','cwtX','m','chart','Scaled from the drawing on p. 7. The charts point to about 5.6 m'],
 ['geometry.footX','footX','m','published',BR+' p. 7'],
 ['geometry.headOffset','headOffset','m','assumed','Not published'],
 ['boom','boomData','','assumed',BK+'. About 4 t heavier at 24 m than the 235 t total suggests'],
 ['weights.slmast','slmast','t','assumed',BK],
 ['geometry.slmastX','slmastX','m','assumed','Middle of a 30 m mast with its point at 9 m']])
for c in(sl,cc): json.dump(c,open(c['id']+'.json','w'),indent=1,ensure_ascii=False)
json.dump([dict(id='xgc400',name='XCMG XGC400-I',maxT=400,crane='crane.json',charts='charts.json')]+[dict(id=c['id'],name=c['name'],maxT=c['maxT'],crane=c['id']+'.json',charts=c['id']+'.charts.json') for c in(sl,cc)],open('cranes.json','w'),indent=1)
