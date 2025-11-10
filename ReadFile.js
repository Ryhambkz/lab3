// ReadFile.js
const fs = require('fs');

// Récupère le nom du fichier en argument
const fileName = process.argv[2];

if (!fileName) {
  console.log("Usage : node ReadFile.js <nom_du_fichier>");
  process.exit(1);
}

try {
  const data = fs.readFileSync(fileName, 'utf8');
  console.log(data);
} catch (err) {
  console.error("Erreur de lecture :", err.message);
}