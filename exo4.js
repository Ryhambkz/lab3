// exo4.js
const fs = require('fs');

// Récupération des arguments
const fileName = process.argv[2];
const text = process.argv[3];

// Vérification des paramètres
if (!fileName || !text) {
  console.log("Usage: node exo4.js <nom_fichier> <texte>");
  process.exit(1);
}

// Écriture dans le fichier
fs.writeFileSync(fileName, text);
console.log("Le fichier a été sauvegardé !");

// Lecture et affichage du contenu
const content = fs.readFileSync(fileName, 'utf8');
console.log("\nContenu du fichier :");
console.log(content);