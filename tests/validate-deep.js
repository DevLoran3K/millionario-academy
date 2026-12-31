/* ============ VALIDADOR DE AULAS DEEP (data-deep-N.js) ============
   Uso: node tests/validate-deep.js <caminho-do-arquivo> <NOME_DA_CONST> [minChars] [cjk]
   Ex.: node tests/validate-deep.js renderer/js/data-deep-5.js DEEP_CONTENT_5 4000
        node tests/validate-deep.js renderer/js/data-deep-7.js DEEP_CONTENT_7 4000 cjk
   Verifica: sintaxe, tamanho mínimo, presença de código, CJK (salvo permitido), cirílico.
================================================================== */
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const file = process.argv[2];
const name = process.argv[3];
const min = parseInt(process.argv[4] || '4000', 10);
const allowCjk = process.argv[5] === 'cjk';

if (!file || !name) {
  console.log('Uso: node tests/validate-deep.js <arquivo> <CONST> [minChars] [cjk]');
  process.exit(1);
}

const code = fs.readFileSync(file, 'utf8');
const ctx = { console };
vm.createContext(ctx);
try {
  vm.runInContext(code, ctx, { filename: path.basename(file) });
} catch (e) {
  console.log('ERRO DE SINTAXE/EXECUÇÃO:', e.message);
  process.exit(1);
}

let D;
try {
  vm.runInContext('globalThis.__d = ' + name + ';', ctx);
  D = ctx.__d;
} catch (e) {
  console.log('ERRO: const ' + name + ' não encontrada:', e.message);
  process.exit(1);
}

if (!D || typeof D !== 'object') {
  console.log('ERRO: ' + name + ' não é um objeto');
  process.exit(1);
}

const bad = [];
const keys = Object.keys(D);
for (const k of keys) {
  const v = D[k];
  if (typeof v !== 'string') { bad.push(k + ': valor não é string'); continue; }
  if (v.length < min) bad.push(k + ': curta demais (' + v.length + ' < ' + min + ' chars)');
  if (!/<pre>|<code>/.test(v)) bad.push(k + ': SEM CÓDIGO (falta <pre>/<code>)');
  if (!allowCjk && /[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af]/.test(v)) bad.push(k + ': contém CJK não permitido');
  if (/[\u0400-\u04ff]/.test(v)) bad.push(k + ': contém caractere cirílico');
  if (/[a-zA-Z\u00c0-\u00ff]\$\{/.test(v) === false && v.includes('${')) {
    // ${ dentro de template literal já teria quebrado o load; se chegou aqui, é literal escapado — ok
  }
}

console.log('Arquivo:', path.basename(file), '| aulas:', keys.length, '| mínimo exigido:', min, 'chars');
if (bad.length) {
  console.log('PROBLEMAS (' + bad.length + '):');
  for (const b of bad) console.log('  -', b);
  process.exit(1);
}
console.log('OK — todas as aulas válidas (tamanho, código, sem CJK/cirílico indevido).');