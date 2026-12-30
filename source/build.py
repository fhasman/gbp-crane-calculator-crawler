import json,sqlite3
P='../proj/site/charts.json'; W=json.load(open('../zip/XGC400_project/data/weights.json')); w=W['published']; e=W['combined_estimates_insert_order_assumed']
out=[]
for c in json.load(open(P)):
    if c['cond'] not in('HB','LB','HW','SHB','SLB','SHW'): continue
    o={k:c[k] for k in('cond','cwt','boom','ang','jib','slr','mp') if k in c}
    if c['code']=='110+20': o['cwt']='110+40'   # code misprint: header of the same page says 40 t car-body
    f=c['foot']; o['cols']=c['cols']
    if 'reeving' in f: o['reeve']=f['reeving']
    if 'reeving_single' in f: o['single']=f['reeving_single']
    if 'reeving_double' in f: o['double']=f['reeving_double']
    if 'hook_block_t' in f: o['hook']=[list(x) for x in zip(f['hook_block_t'],f['hook_weight_t'])]
    if c['cond']=='SHB' and c['code'].replace(' ','')=='H48SR12,110+40': o['block']=[[12,6]]
    o['rows']=c['rows']; out.append(o)
open('charts.json','w').write('[\n'+',\n'.join(json.dumps(o,separators=(',',':'),ensure_ascii=False) for o in out)+'\n]')
d=sqlite3.connect('../proj/xgc400.sqlite')
rope={}
for p,t in d.execute("select parts,max(capacity_t) from rope_limit where rope='Φ28' group by parts"): rope[p]=t
SS='Tiong Woon spec sheet'; DR='Scaled from manual drawing p. 1-2'
cr=dict(id='xgc400',name='XCMG XGC400-I',maxT=400,
 fam=dict(kinds=[['H','Heavy','Berat'],['L','Light','Ringan'],['J','Tower jib','Tower jib']],sls=[['STD','No superlift','Tanpa superlift'],['SL','Superlift','Superlift']],
  cond={**{c:dict(kind=k,sl='STD',jib=k=='J',mast=False,ballast=False) for c,k in(('HB','H'),('LB','L'),('HW','J'))},**{c:dict(kind=k,sl='SL',jib=k=='J',mast=True,ballast=True) for c,k in(('SHB','H'),('SLB','L'),('SHW','J'))}}),
 start=dict(kind='H',sl='STD',cwt='150+40',boom=48,jib=36,ang=85,slr=16),
 ropeKgPerM=3.85,ropeSingle=rope,jibStruts=w['jib_struts'],
 geometry=dict(gauge=7.2,trackLength=9.44,trackWidth=1.2,footX=1.65,footH=2.51,headOffset=1.35,cwtX=-6.15,baseX=0,winchX=-1.8,mastX=-3.6,slmastX=-6.0),
 weights=dict(tracks=2*w['track_frame_each'],base=w['basic_machine'],carbody=40,winch=w['hoist_winch'],mast=w['mast_assembly'],slmast=W['assumed']['superlift_mast_total']),
 boom=dict(butt=w['boom_butt'],buttLen=10.5,head=w['boom_head']+w['boom_sheave_block'],headLen=1.5),
 heavyBoom={int(k):v for k,v in e['heavy_boom_by_length_m'].items()},lightBoom={int(k):v for k,v in e['light_boom_by_length_m'].items()},jib={int(k):v for k,v in e['tower_jib_incl_struts_by_length_m'].items()},
 hooks=[dict(max=m,w=w[f'hook_{m}t']) for m in(16,50,160,260,350)]+[dict(max=400,w=6.6)],
 data=[
 ['geometry.gauge','gauge','m','assumed','Not published anywhere we could reach. Worked back from the 33 heavy boom charts: they agree on a tipping line 3.5 to 3.9 m from centre. Confirm on site with a tape'],
 ['geometry.trackLength','trackLength','m','chart',DR+', wheel centre to wheel centre. A dealer page says 9.5 m'],
 ['geometry.trackWidth','trackWidth','m','published',SS],
 ['weights.tracks','tracks','t','published',SS+', 2 × 30.9'],
 ['weights.base','base','t','published',SS+', basic machine'],
 ['geometry.baseX','baseX','m','assumed','Taken as centred on the slew axis'],
 ['weights.carbody','carbody','t','published',SS+'. Manual pages disagree on which counterweight this is'],
 ['geometry.cwtX','cwtX','m','chart',DR+', middle of the slab stack'],
 ['weights.winch','winch','t','published',SS],
 ['geometry.winchX','winchX','m','chart',DR+', between the two drums'],
 ['weights.mast','mast','t','published',SS],
 ['geometry.mastX','mastX','m','chart',DR+', middle of the mast'],
 ['geometry.footX','footX','m','chart','Drawing p. 1-2; matches angle and radius pairs in the TBM charts within 3 cm'],
 ['geometry.headOffset','headOffset','m','chart','From angle and radius pairs in the TBM charts'],
 ['boom','boomData','','assumed','Published part weights, but the order of inserts is assumed. Pendants and ropes not included. Long light booms look too heavy'],
 ['weights.slmast','slmast','t','assumed','weights.json estimate'],
 ['geometry.slmastX','slmastX','m','assumed','Middle of a 30 m mast at 13 m radius, drawing p. 2-2-2'],
 ])
json.dump(cr,open('crane.json','w'),indent=1,ensure_ascii=False)
