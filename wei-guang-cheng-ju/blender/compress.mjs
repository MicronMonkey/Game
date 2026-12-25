// 壓縮 GLB：node compress.mjs 輸出資料夾 檔案...（需要 @gltf-transform/core extensions functions）
import { NodeIO } from '@gltf-transform/core'; import { KHRMeshQuantization } from '@gltf-transform/extensions'; import { quantize, weld, prune, dedup } from '@gltf-transform/functions'; import path from 'path';
const io = new NodeIO().registerExtensions([KHRMeshQuantization]), [out, ...f] = process.argv.slice(2);
for (const p of f) { const d = await io.read(p); await d.transform(dedup(), weld(), quantize({ pattern: /^(NORMAL|COLOR|WEIGHTS|TEXCOORD)/, quantizeNormal: 8, quantizeTexcoord: 12, quantizeColor: 8, quantizeWeight: 8 }), prune({ keepAttributes: true, keepLeaves: true })); await io.write(path.join(out, path.basename(p)), d); }
