import re, json, os
ROOT='/downloads/laq'
sdata=open(f'{ROOT}/surahs-data.js',encoding='utf-8').read()
TEXT=json.loads(open(f'{ROOT}/quran-text.js',encoding='utf-8').read()[len('window.__LAQ_TEXT__='):].rstrip().rstrip(';'))
os.makedirs(f'{ROOT}/text',exist_ok=True)
tot=0
for n in range(1,115):
    arr=TEXT[str(n)]
    js='window.__LAQ_TX=window.__LAQ_TX||{};window.__LAQ_TX[%d]=%s;\n'%(n,json.dumps(arr,ensure_ascii=False,separators=(',',':')))
    p=f'{ROOT}/text/{n}.js'; open(p,'w',encoding='utf-8').write(js); tot+=len(js.encode())
print('text parts bytes',tot)
# tafsir per surah (Muyassar)
tf=open(f'{ROOT}/tafsir-muyassar.js',encoding='utf-8').read()
obj=json.loads(tf[tf.index('=')+1:].rstrip().rstrip(';'))
muy=obj['ar.muyassar']
os.makedirs(f'{ROOT}/tafsir/muyassar',exist_ok=True)
tot2=0
for n in range(1,115):
    arr=muy['s'][str(n)]
    js='window.__LAQ_TFM=window.__LAQ_TFM||{};window.__LAQ_TFM[%d]=%s;\n'%(n,json.dumps(arr,ensure_ascii=False,separators=(',',':')))
    p=f'{ROOT}/tafsir/muyassar/{n}.js'; open(p,'w',encoding='utf-8').write(js); tot2+=len(js.encode())
print('tafsir parts bytes',tot2)
