const fs = require('fs');
const path = require('path');

const pkgPath = path.join(__dirname, 'package.json');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));

// Separa la versión actual (ej: "2.0.0" -> [2, 0, 0])
let [major, minor, patch] = pkg.version.split('.').map(Number);

// Lógica de auto-incremento (Aumenta el parche: 2.0.0 -> 2.0.1)
patch += 1;

// Asigna la nueva versión
pkg.version = `${major}.${minor}.${patch}`;

// Guarda el archivo
fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2));
console.log(`\n✅ Versión actualizada a: v${pkg.version}\n`);