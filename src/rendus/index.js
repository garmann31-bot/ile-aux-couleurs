import { afficherPaquets } from './paquets.js';
import { afficherRanger } from './ranger.js';
import { afficherSuite } from './suite.js';

// Pour chaque type d'énigme, la fonction qui l'affiche dans la zone de jeu.
export const rendus = {
  paquets: afficherPaquets,
  ranger: afficherRanger,
  suite: afficherSuite,
};
