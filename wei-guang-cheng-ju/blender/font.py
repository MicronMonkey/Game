"""重做遊戲字型子集：python font.py <NotoSansCJK-Black.ttc>（需要 fonttools）。新增台詞後執行"""
import re, sys, os
from fontTools.ttLib import TTCollection
from fontTools import subset
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
rd = lambda p: open(os.path.join(R, p), encoding='utf8').read()
g = rd('assets/game.js'); i = g.index('const PERSUADE = {')
txt = rd('assets/play.js') + g[i:i + 9000] + ''.join(re.findall(r'(?:objective|label|name): "([^"]+)"', g)) + rd('assets/open.js') + rd('assets/world.js') + rd('assets/battle.js') + rd('assets/finale.js') + ''.join(re.findall(r'return \["([^"]+)"', g)) + ''.join(re.findall(r'(?:claim|word|who): "([^"]+)"', g)) + ''.join(re.findall(r'\[(?:null|"\w+"), "([^"]+)", (?:true|false)\]', g)) + rd('index.html').split('id="opening"')[1].split('id="how-panel"')[0].split('<a class')[0] + rd('index.html').split('id="how-panel"')[1][:900] + '開始載入模型中說服同事關繼續自由探索從頭'
ch = ''.join(sorted({c for c in txt if 0x2000 < ord(c) < 0xffff} | set(map(chr, range(32, 127)))))
f = [x for x in TTCollection(sys.argv[1]).fonts if 'TC' in x['name'].getDebugName(1)][0]
o = subset.Options(); o.flavor = 'woff'; o.layout_features = ['kern', 'palt', 'locl']; o.desubroutinize = True; o.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14]
s = subset.Subsetter(o); s.populate(text=ch); s.subset(f); f.flavor = 'woff'; f.save(os.path.join(R, 'assets/wg.woff')); print(len(ch), '字')
