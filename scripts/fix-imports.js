const fs = require('fs');
const path = require('path');

function walk(dir, cb) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(dirent => {
    const res = path.resolve(dir, dirent.name);
    if (dirent.isDirectory()) walk(res, cb);
    else cb(res);
  });
}

const root = path.resolve(__dirname, '..', 'src');
const exts = ['.ts', '.tsx', '.js', '.jsx'];
let modified = 0;
let files = 0;
walk(root, (file) => {
  if (!exts.includes(path.extname(file))) return;
  let src = fs.readFileSync(file, 'utf8');
  const original = src;
  // Replace import specifiers like "package@1.2.3" or "@scope/pkg@1.2.3"
  src = src.replace(/(['\"])@?([\w@\-\/]+?)@\d[\w\.\-]*\1/g, (m, q, pkg) => {
    // If pkg already starts with @ (scoped), keep the @
    if (pkg.startsWith('@')) return q + pkg + q;
    return q + pkg + q;
  });

  // Also replace occurrences in from "pkg@1.2.3"
  src = src.replace(/from\s+(['\"])@?([\w@\-\/]+?)@\d[\w\.\-]*\1/g, (m, q, pkg) => {
    return 'from ' + q + pkg + q;
  });

  if (src !== original) {
    fs.writeFileSync(file, src, 'utf8');
    modified++;
  }
  files++;
});
console.log(`Scanned ${files} files, modified ${modified} files.`);
