// Utilitário de diagnóstico: procura quadros (<pre>) com termos de programação
// dentro de um arquivo de dados. Uso: node scripts/math-deep-clean.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ctx = { console };
vm.createContext(ctx);
const arquivo = path.join(__dirname, '..', 'renderer', 'js', 'data-deep-6.js');
vm.runInContext(fs.readFileSync(arquivo, 'utf8'), ctx);
vm.runInContext('globalThis.__d = DEEP_CONTENT_6', ctx);
const dados = ctx.__d;
const achados = [];
for (const [chave, html] of Object.entries(dados)) {
  const pres = [...html.matchAll(/<pre>([\s\S]*?)<\/pre>/g)];
  pres.forEach((m, i) => {
    if (/(javascript|python|console\.log|Math\.|function\s|def |import |print\(|const |let |return |# |\/\/|==|!=)/i.test(m[1])) {
      achados.push({ key: chave, idx: i, pre: m[1] });
    }
  });
}
console.log('Quadros com termos de programação:', achados.length);
if (achados.length) console.log(JSON.stringify(achados, null, 2));
