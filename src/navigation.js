// Navigation entre les écrans du jeu.
// Chaque écran est une fonction qui reçoit la zone d'affichage et l'objet de navigation,
// et remplit la zone. Le bouton retour d'Android ramène à l'écran précédent.

const ecrans = new Map();
let zone = null;

export function enregistrer(nom, afficher) {
  ecrans.set(nom, afficher);
}

function afficher(nom, params) {
  const ecran = ecrans.get(nom);
  if (!ecran) throw new Error(`Écran inconnu : ${nom}`);
  zone.replaceChildren();
  zone.dataset.ecran = nom;
  ecran(zone, { aller, retour, params: params ?? {} });
}

export function aller(nom, params) {
  history.pushState({ nom, params }, '');
  afficher(nom, params);
}

export function retour() {
  history.back();
}

export function demarrer(element, premierEcran) {
  zone = element;
  history.replaceState({ nom: premierEcran }, '');
  window.addEventListener('popstate', (evenement) => {
    const etat = evenement.state ?? { nom: premierEcran };
    afficher(etat.nom, etat.params);
  });
  afficher(premierEcran);
}
