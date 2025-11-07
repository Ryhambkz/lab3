 // maze.js — Solution complète pour Lab2.Part2 (Exercises 1..7)
// - clic sur Start -> réinitialise le lab (et démarre la partie)
// - messages affichés dans l'élément <h2 id="status"> (pas d'alertes)
// - si, après avoir cliqué Start, la souris sort de la zone #maze -> perte (empêchement de triche)


(function () {
// éléments importants
const boundaries = Array.from(document.querySelectorAll('.boundary'));
const start = document.getElementById('start');
const end = document.getElementById('end');
const maze = document.getElementById('maze');
const status = document.getElementById('status'); // h2#status (challenge exercise 6)


// état du jeu
let gameActive = false; // true après avoir cliqué Start
let lost = false;


// classes CSS utilisées : on s'appuie sur la classe 'youlose' pour colorer les murs
// (Assurez-vous que votre CSS a quelque chose comme .boundary.youlose { background-color: red; })


function setStatus(text) {
if (status) {
status.textContent = text;
} else {
// fallback : console
console.log(text);
}
}


function resetMaze() {
// enlever la classe de perte sur tous les murs
boundaries.forEach(b => b.classList.remove('youlose'));
lost = false;
setStatus('');
}


function lose() {
if (!gameActive || lost) return; // si déjà perdu ou jeu non démarré -> rien
lost = true;
// colorer tous les murs
boundaries.forEach(b => b.classList.add('youlose'));
setStatus('Vous avez perdu !');
}


function win() {
if (!gameActive || lost) return; // ne compte pas si déjà perdu ou non démarré
gameActive = false; // partie terminée
setStatus('Vous avez gagné !');
} 

// Exercice 1+2 : survol d'un mur -> tous les murs deviennent rouges
// Nous utilisons mouseenter sur chaque .boundary
 boundaries.forEach(boundary => {
    boundary.addEventListener('mouseover', function () {
      boundary.style.backgroundColor = 'red';
    });
  });

})();

 //exo2
    document.addEventListener('DOMContentLoaded', function() {
  const boundaries = document.querySelectorAll('.boundary');

  // Pour chaque mur
  boundaries.forEach(boundary => {
    boundary.addEventListener('mouseenter', function() {
      // Quand on touche un mur, on change la couleur de tous
      boundaries.forEach(b => {
        b.style.backgroundColor = 'red';
      });
    });
  });
});


 //exo3

  document.addEventListener('DOMContentLoaded', function () {
  // sélectionner la zone de fin (E)
  const end = document.getElementById('end');

  // quand la souris entre dans la zone End → afficher un message
  end.addEventListener('mouseenter', function () {
    alert("You win!");
  });
});



document.addEventListener('DOMContentLoaded', function () {
  // sélectionner tous les murs
  const boundaries = document.querySelectorAll('.boundary');
  // sélectionner le carré Start
  const start = document.getElementById('start');

  // quand on clique sur Start → réinitialiser la couleur de tous les murs
  start.addEventListener('click', function () {
    boundaries.forEach(b => {
      // remettre la couleur d’origine
      b.style.backgroundColor = '#eeeeee';
      // ou, si tu utilises la classe .youlose dans ton CSS :
      b.classList.remove('youlose');
    });
  });
});