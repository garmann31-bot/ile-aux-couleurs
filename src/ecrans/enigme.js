import { element, bouton, boutonRetour } from '../ui.js';
import { dire, taire, nomDeLaVoix } from '../voix.js';
import { rendreDeplacable, estDans } from '../glisser.js';

// Énigme d'essai : mettre un nombre donné de coquillages dans le seau.
// Elle sert à vérifier sur la tablette la voix et le glisser-déposer,
// avant les vraies énigmes de l'étape 5.

const COQUILLAGE = `<svg viewBox="0 0 64 64" aria-hidden="true">
  <path d="M32 6 C12 10 4 30 10 46 L32 58 L54 46 C60 30 52 10 32 6 Z" fill="#f6c9a8" stroke="#c98a62" stroke-width="3"/>
  <path d="M32 10 V56 M22 12 L26 54 M42 12 L38 54 M14 22 L20 50 M50 22 L44 50" stroke="#c98a62" stroke-width="2.5" fill="none" stroke-linecap="round"/>
</svg>`;

const SEAU = `<svg viewBox="0 0 200 180" aria-hidden="true">
  <path d="M30 50 Q100 -20 170 50" stroke="#555" stroke-width="6" fill="none"/>
  <path d="M20 50 H180 L160 170 H40 Z" fill="#4fa3e0" stroke="#2f73a8" stroke-width="5"/>
  <path d="M20 50 H180" stroke="#2f73a8" stroke-width="10"/>
</svg>`;

const NOMBRE_DE_COQUILLAGES = 12;

function nombreCible() {
  return 4 + Math.floor(Math.random() * 6); // entre 4 et 9
}

export function enigme(zone, nav) {
  const cible = nombreCible();
  const texteConsigne = `Aide-moi à ranger la plage ! Mets ${cible} coquillages dans le seau, puis appuie sur « C'est fait ».`;

  const ecran = element('section', 'ecran ecran-enigme');
  const entete = element('header', 'entete');
  const retour = boutonRetour(nav);
  retour.addEventListener('click', taire);
  entete.append(retour, element('h2', null, nav.params.nomLieu ?? 'Énigme'));

  const consigne = element('p', 'consigne', texteConsigne);

  const jeu = element('div', 'zone-jeu zone-jeu-active');
  const seau = element('div', 'seau');
  seau.innerHTML = SEAU;
  const compteur = element('div', 'compteur', '0');
  seau.append(compteur);
  jeu.append(seau);

  const compter = () => {
    const n = jeu.querySelectorAll('.coquillage.dans-le-seau').length;
    compteur.textContent = String(n);
    return n;
  };

  // Les coquillages sont éparpillés sur la moitié gauche du sable.
  requestAnimationFrame(() => {
    const largeur = jeu.clientWidth * 0.55;
    const hauteur = jeu.clientHeight;
    for (let i = 0; i < NOMBRE_DE_COQUILLAGES; i++) {
      const c = element('div', 'coquillage');
      c.innerHTML = COQUILLAGE;
      c.style.left = `${20 + Math.random() * (largeur - 120)}px`;
      c.style.top = `${20 + Math.random() * (hauteur - 120)}px`;
      c.style.rotate = `${Math.round(Math.random() * 60 - 30)}deg`;
      rendreDeplacable(c, jeu, (objet) => {
        objet.classList.toggle('dans-le-seau', estDans(objet, seau));
        compter();
      });
      jeu.append(c);
    }
  });

  const pied = element('footer', 'pied-enigme');
  const axolotl = element('div', 'axolotl', 'Axolotl');
  const bulle = element('p', 'bulle', '');
  const reecouter = bouton('Réécouter', 'bouton-secondaire', () => dire(texteConsigne));
  const fini = bouton("C'est fait", 'bouton-valider', () => {
    const n = compter();
    let reponse;
    if (n === cible) {
      reponse = `Bravo ! Il y a bien ${cible} coquillages dans le seau. Merci pour ton aide !`;
      bulle.classList.add('reussi');
    } else if (n < cible) {
      reponse = `Presque ! Il y a ${n} coquillages dans le seau. Il en faut ${cible}. Ajoutes-en encore.`;
    } else {
      reponse = `Oups, il y a ${n} coquillages dans le seau. Il en faut seulement ${cible}. Enlèves-en quelques-uns.`;
    }
    bulle.textContent = reponse;
    dire(reponse);
  });
  pied.append(axolotl, bulle, reecouter, fini);

  const diagnostic = element('p', 'diagnostic', 'Voix : recherche…');
  nomDeLaVoix().then((nom) => (diagnostic.textContent = `Voix : ${nom}`));

  ecran.append(entete, consigne, jeu, pied, diagnostic);
  zone.append(ecran);

  dire(texteConsigne);
}
