// Petits outils de tirage au hasard. « alea » est une fonction qui renvoie un nombre
// entre 0 et 1 (Math.random par défaut) : les tests peuvent en fournir une prévisible.

export function entier(min, max, alea = Math.random) {
  return min + Math.floor(alea() * (max - min + 1));
}

export function choisir(liste, alea = Math.random) {
  return liste[Math.floor(alea() * liste.length)];
}

export function melanger(liste, alea = Math.random) {
  const copie = [...liste];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(alea() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

// Générateur prévisible, pour les tests.
export function aleaPrevisible(graine = 1) {
  let etat = graine >>> 0;
  // On fait tourner le générateur quelques fois pour que des graines voisines
  // donnent des tirages vraiment différents.
  for (let i = 0; i < 8; i++) etat = (etat * 1664525 + 1013904223) >>> 0;
  return () => {
    etat = (etat * 1664525 + 1013904223) >>> 0;
    return etat / 2 ** 32;
  };
}
