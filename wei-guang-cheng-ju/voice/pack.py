"""把配音打包成 assets/voice-new.js。檔名和原本相同的會取代原錄音（原檔留在 audio-*.js 不動）。
用法：python pack.py <放 mp3 的資料夾>（會保留先前打包過、這次沒給的檔案）"""
import sys, os, re, glob, base64
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'voice-new.js')
v = dict(re.findall(r'"([\w-]+\.mp3)": "([^"]+)"', open(out).read())) if os.path.exists(out) else {}
for p in glob.glob(os.path.join(sys.argv[1], '*.mp3')):
    v[os.path.basename(p)] = 'data:audio/mpeg;base64,' + base64.b64encode(open(p, 'rb').read()).decode()
open(out, 'w').write('/* 新配音：由 voice/pack.py 產生，不要手改 */\nwindow.__WG_VOICE = {\n' + ',\n'.join(f'"{k}": "{d}"' for k, d in sorted(v.items())) + '\n};\n')
print(len(v), '句', os.path.getsize(out) // 1024, 'KB')
