import fs from 'fs';

function inner(svg) {
  const m = svg.match(/<svg\b[^>]*>([\s\S]*)<\/svg>/);
  if (!m) throw new Error('not an svg');
  return m[1];
}

function prefix(body, p) {
  const ids = new Set();
  for (const m of body.matchAll(/\bid="([^"]+)"/g)) ids.add(m[1]);
  let out = body;
  for (const id of ids) {
    out = out.split(`id="${id}"`).join(`id="${p}-${id}"`);
    out = out.split(`url(#${id})`).join(`url(#${p}-${id})`);
    out = out.split(`href="#${id}"`).join(`href="#${p}-${id}"`);
  }
  return out;
}

// 每只 svg 自带一块背景 rect（#f6f1ec），合画时会把对方盖掉 —— 去掉
function stripBg(body) {
  return body.replace(/<rect\b[^>]*fill="#f6f1ec"[^>]*\/>/g, '');
}

const catRaw = fs.readFileSync('draw/cat.svg', 'utf8');
const dogRaw = fs.readFileSync('draw/dog.svg', 'utf8');

const cat = prefix(stripBg(inner(catRaw)), 'cat');
const dog = prefix(stripBg(inner(dogRaw)), 'dog');

const out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -30 230 180" width="690" height="540">
<rect x="-10" y="-30" width="230" height="180" fill="#f6f1ec"/>
<g transform="translate(0,10)">${cat}</g>
<g transform="translate(96,14)">${dog}</g>
</svg>`;

fs.writeFileSync('draw/out.svg', out);
fs.writeFileSync('draw/out4.svg', out);
fs.writeFileSync('draw/out5.svg', out);
console.log('combine ok', out.length);
