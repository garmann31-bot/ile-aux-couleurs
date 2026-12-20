import { element, bouton, boutonRetour } from '../ui.js';

// Écran d'énigme : la consigne en haut, la zone de jeu au centre,
// l'axolotl en bas avec ses boutons. Les vraies énigmes arrivent aux étapes suivantes.
export function enigme(zone, nav) {
  const ecran = element('section', 'ecran ecran-enigme');
  const entete = element('header', 'entete');
  entete.append(boutonRetour(nav), element('h2', null, nav.params.nomLieu ?? 'Énigme'));

  const consigne = element('p', 'consigne', "Ici, l'axolotl lira la consigne de l'énigme.");
  const jeu = element('div', 'zone-jeu', 'Zone de jeu');

  const pied = element('footer', 'pied-enigme');
  const axolotl = element('div', 'axolotl', 'Axolotl');
  const reecouter = bouton('Réécouter', 'bouton-secondaire');
  const indice = bouton('Indice', 'bouton-secondaire');
  reecouter.disabled = true;
  indice.disabled = true;
  pied.append(axolotl, reecouter, indice);

  ecran.append(entete, consigne, jeu, pied);
  zone.append(ecran);
}
