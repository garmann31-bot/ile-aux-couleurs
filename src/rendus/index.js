import { afficherPaquets } from './paquets.js';
import { afficherCompter } from './compter.js';
import { afficherRanger } from './ranger.js';
import { afficherSuite } from './suite.js';
import { afficherGrandRangement } from './grand-rangement.js';

// Pour chaque type d'énigme, la fonction qui l'affiche dans la zone de jeu.
export const rendus = {
  paquets: afficherPaquets,
  compter: afficherCompter,
  ranger: afficherRanger,
  suite: afficherSuite,
  grandRangement: afficherGrandRangement,
};
