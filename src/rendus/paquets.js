import { element } from '../ui.js';
import { COQUILLAGE, FILET, SEAU } from '../dessins.js';
import { rendreDeplacable, estDans } from '../glisser.js';

// Glisser des filets de 10 et des coquillages seuls dans le seau.
export function afficherPaquets(jeu, { donnees }) {
  jeu.classList.add('zone-jeu-active');
  const seau = element('div', 'seau');
  seau.innerHTML = SEAU;
  jeu.append(seau);

  const objets = [];
  const ajouter = (classe, dessin, x, y) => {
    const o = element('div', `objet ${classe}`);
    o.innerHTML = dessin;
    o.style.left = `${x}px`;
    o.style.top = `${y}px`;
    rendreDeplacable(o, jeu, (obj) => obj.classList.toggle('dans-le-seau', estDans(obj, seau)));
    jeu.append(o);
    objets.push(o);
  };

  requestAnimationFrame(() => {
    // Les filets sur une rangée en haut, les coquillages seuls éparpillés en dessous.
    for (let i = 0; i < donnees.filets; i++) ajouter('filet', FILET, 24 + i * 108, 20);
    const largeur = jeu.clientWidth * 0.55;
    for (let i = 0; i < donnees.seuls; i++) {
      const x = 24 + (i % 7) * ((largeur - 100) / 6);
      const y = 150 + Math.floor(i / 7) * 90 + Math.random() * 20;
      ajouter('coquillage', COQUILLAGE, x, y);
    }
  });

  return {
    lireReponse: () => ({
      filets: objets.filter((o) => o.classList.contains('filet') && o.classList.contains('dans-le-seau')).length,
      seuls: objets.filter((o) => o.classList.contains('coquillage') && o.classList.contains('dans-le-seau')).length,
    }),
  };
}
