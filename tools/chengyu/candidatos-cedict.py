#!/usr/bin/env python3
# Lista de candidatos a chengyu a partir de CC-CEDICT (CC BY-SA 4.0, MDBG).
#
# Uso:  python3 tools/chengyu/candidatos-cedict.py <cedict_ts.u8> <salida.tsv>
#
# Toma las entradas de CC-CEDICT marcadas «(idiom)» y deja SÓLO la palabra y su
# pinyin (con marcas de tono, tal cual la fuente: no se copian definiciones).
# Cruza con: nivel HSK de la app (data/hsk*.json), el módulo de chengyu
# (tools/chengyu/fuente.json) y el índice del libro (docs/chengyu-indice-100-*.md).
# La marca «(idiom)» no la tienen todos los chengyu: lo que falte, se suma a mano.
# El archivo de CC-CEDICT NO va al repositorio. Bájalo de mdbg.net o usa el que
# trae el paquete pycccedict de PyPI. Los significados y ejemplos en español son propios.
import re,json,sys,collections
import os
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'
TONE={'a':'āáǎàa','e':'ēéěèe','i':'īíǐìi','o':'ōóǒòo','u':'ūúǔùu','ü':'ǖǘǚǜü'}
def syl(s):
    m=re.match(r'^([a-zA-ZüÜ:]+?)([1-5])$',s)
    if not m: return s
    b,t=m.group(1).replace('u:','ü').replace('v','ü'),int(m.group(2))
    if t==5: return b
    low=b.lower()
    for v in ('a','e'):
        if v in low:
            i=low.index(v);return b[:i]+TONE[v][t-1]+b[i+1:]
    if 'ou' in low:
        i=low.index('o');return b[:i]+TONE['o'][t-1]+b[i+1:]
    idx=max(i for i,c in enumerate(low) if c in 'iouü')
    return b[:idx]+TONE[low[idx]][t-1]+b[idx+1:]
hsk={}
for n in range(1,10):
    for e in json.load(open(R+'data/hsk%d.json'%n,encoding='utf8')): hsk[e['h']]=n
mod={e['zh'] for e in json.load(open(R+'tools/chengyu/fuente.json',encoding='utf8'))['entradas']}
book={}
for f in ('parte1','parte3'):
    for l in open(R+'docs/chengyu-indice-100-%s.md'%f,encoding='utf8'):
        m=re.match(r'^\| (\d+) \| ([^ |]+) \|',l)
        if m and re.search(r'[\u4e00-\u9fff]{3,}',m.group(2)): book[m.group(2)]=int(m.group(1))
rows={}
for l in open(sys.argv[1],encoding='utf8'):
    if l[0]=='#':continue
    m=re.match(r'^(\S+) (\S+) \[([^\]]+)\] /(.*)/$',l.strip())
    if not m:continue
    t,s,p,d=m.groups()
    if '(idiom)' not in d: continue
    if s in rows: continue
    rows[s]=(' '.join(syl(x) for x in p.split()),len(s))
out=[]
for s,(p,n) in rows.items():
    out.append((s,p,n,hsk.get(s,''),'MODULO' if s in mod else '',book.get(s,'')))
c=collections.Counter(o[2] for o in out)
print('entradas (idiom):',len(out),'por largo:',sorted(c.items()))
four=[o for o in out if o[2]==4]
print('de 4 caracteres:',len(four),'| en HSK:',sum(1 for o in four if o[3]),'| ya en módulo:',sum(1 for o in four if o[4]),'| en el libro (partes 1 y 3):',sum(1 for o in four if o[5]!=''))
hc=collections.Counter(o[3] for o in four if o[3]);print('por nivel HSK:',sorted(hc.items()))
bk=[o for o in out if o[5]!='']
print('del libro encontrados en CEDICT:',len(bk),'de',len(book))
print('libro NO en CEDICT como (idiom):',[ (k,v) for k,v in book.items() if k not in rows])
with open(sys.argv[2],'w',encoding='utf8') as f:
    f.write('chengyu\tpinyin\tlargo\thsk\ten_modulo\trelato_libro\n')
    for o in sorted(out,key=lambda o:(o[2]!=4,o[3]=='',o[3] or 0,o[0])): f.write('\t'.join(str(x) for x in o)+'\n')
