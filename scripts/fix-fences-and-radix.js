const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', 'src');

function walk(dir) {
  const res = [];
  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) res.push(...walk(full));
    else if (/\.tsx?$/.test(f)) res.push(full);
  }
  return res;
}

const files = walk(root).filter(p => p.includes(path.join('components', 'ui')) || p.endsWith('main.tsx'));
console.log('Files to fix:', files.length);
for (const file of files) {
  let s = fs.readFileSync(file, 'utf8');
  const hadUseClient = /"use client";/.test(s);
  // remove markdown fences (handle CRLF)
  s = s.replace(/```tsx\r?\n?/g, '');
  s = s.replace(/```\r?\n?/g, '');
  // replace wrong radix imports like "radix-ui/..." to "@radix-ui/..."
  s = s.replace(/(['"])radix-ui\//g, "$1@radix-ui/");
  // remove multiple occurrences of "use client" then re-add at top if originally present
  s = s.replace(/\r?\n?\s*"use client";\s*\r?\n?/g, '\r\n');
  if (hadUseClient) s = '"use client";\n\n' + s.trimStart();
  fs.writeFileSync(file, s, 'utf8');
  console.log('Fixed', file);
}
console.log('Done');
