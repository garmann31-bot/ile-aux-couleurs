import { element, bouton, boutonRetour } from '../ui.js';
import { dire, taire } from '../voix.js';
import { parties } from '../enigmes/index.js';
import { rendus } from '../rendus/index.js';

const BRAVOS = ['Bravo !', 'Super, c’est juste !', 'Génial, bien joué !', 'Excellent !'];

// Écran d'énigme : une partie de plusieurs énigmes à la suite.
// La consigne en haut, la zone de jeu au centre, l'axolotl en bas.
export function enigme(zone, nav) {
  const partie = parties[nav.params.lieu];
  const fiches = partie.creer();
  let numero = 0;

  const ecran = element('section', 'ecran ecran-enigme');
  const entete = element('header', 'entete');
  const retour = boutonRetour(nav);
  retour.addEventListener('click', taire);
  const progression = element('div', 'progression');
  entete.append(retour, element('h2', null, partie.nom), progression);

  const consigne = element('p', 'consigne');
  const jeu = element('div', 'zone-jeu');
  const pied = element('footer', 'pied-enigme');
  const axolotl = element('div', 'axolotl', 'Axolotl');
  const bulle = element('p', 'bulle');
  const reecouter = bouton('Réécouter', 'bouton-secondaire', () => dire(consigne.textContent));
  const indice = bouton('Indice', 'bouton-secondaire');
  indice.disabled = true; // les indices arrivent à l'étape 7
  const valider = bouton("C'est fait", 'bouton-valider');
  pied.append(axolotl, bulle, reecouter, indice, valider);
  ecran.append(entete, consigne, jeu, pied);
  zone.append(ecran);

  let rendu = null;
  let bloque = false;

  const afficherProgression = () => {
    progression.replaceChildren(
      ...fiches.map((_, i) => element('span', `point${i < numero ? ' fait' : i === numero ? ' actuel' : ''}`)),
    );
  };

  const montrer = () => {
    const fiche = fiches[numero];
    afficherProgression();
    consigne.textContent = fiche.consigne;
    bulle.textContent = '';
    bulle.className = 'bulle';
    jeu.className = 'zone-jeu';
    jeu.replaceChildren();
    rendu = rendus[fiche.type](jeu, fiche);
    valider.disabled = false;
    bloque = false;
    dire(fiche.consigne);
  };

  const terminer = () => {
    numero = fiches.length;
    afficherProgression();
    const message = `Bravo, tu as terminé ${partie.nom.toLowerCase()} ! Un morceau de la plage retrouve ses couleurs.`;
    consigne.textContent = message;
    jeu.className = 'zone-jeu zone-fin';
    jeu.replaceChildren(bouton('Retour à la plage', 'bouton-principal', () => nav.retour()));
    bulle.textContent = '';
    valider.disabled = true;
    reecouter.disabled = true;
    dire(message);
  };

  valider.addEventListener('click', () => {
    if (bloque) return;
    const fiche = fiches[numero];
    const reponse = rendu.lireReponse();
    // Énigme en plusieurs temps : on vérifie le temps en cours.
    if (fiche.etapes && rendu.etape < fiche.etapes.length - 1) {
      const temps = fiche.etapes[rendu.etape];
      if (temps.verifier(reponse)) {
        rendu.passerEtape();
        const suivant = fiche.etapes[rendu.etape];
        consigne.textContent = suivant.consigne;
        bulle.textContent = '';
        dire(suivant.consigne);
      } else {
        const message = temps.messageErreur(reponse);
        bulle.textContent = message;
        dire(message);
      }
      return;
    }
    const verifier = fiche.etapes ? fiche.etapes.at(-1).verifier : fiche.verifier;
    if (verifier(reponse)) {
      bloque = true;
      valider.disabled = true;
      const bravo = BRAVOS[numero % BRAVOS.length];
      bulle.textContent = bravo;
      bulle.className = 'bulle reussi';
      dire(bravo);
      setTimeout(() => {
        numero += 1;
        if (numero < fiches.length) montrer();
        else terminer();
      }, 2000);
    } else {
      const messageErreur = fiche.etapes ? fiche.etapes.at(-1).messageErreur : fiche.messageErreur;
      const message = messageErreur?.(reponse) ?? 'Presque ! Regarde bien et réessaie.';
      bulle.textContent = message;
      bulle.className = 'bulle';
      dire(message);
    }
  });

  montrer();
}
