import { element, bouton } from '../ui.js';
import { COQUILLAGE, FILET, SEAU } from '../dessins.js';
import { rendreDeplacable, estDans } from '../glisser.js';

// Un lot dessiné en petits filets et petits coquillages, sans nombre écrit.
function dessinLot(lot) {
  const d = element('div', 'dessin-lot');
  const filets = element('div', 'mini-filets');
  for (let i = 0; i < lot.filets; i++) {
    const f = element('span', 'mini mini-filet');
    f.innerHTML = FILET;
    filets.append(f);
  }
  const seuls = element('div', 'mini-seuls');
  for (let i = 0; i < lot.seuls; i++) {
    const c = element('span', 'mini mini-coquillage');
    c.innerHTML = COQUILLAGE;
    seuls.append(c);
  }
  d.append(filets, seuls);
  return d;
}

// Le grand rangement du crabe, en deux temps :
// 1. toucher les lots du plus petit au plus grand ;
// 2. fabriquer le lot suivant dans le seau.
export function afficherGrandRangement(jeu, { donnees }) {
  jeu.classList.add('zone-jeu-grand');
  let etape = 0;

  // Temps 1 : ranger les lots.
  const depart = element('div', 'rangee-lots');
  const arrivee = element('div', 'rangee-lots arrivee');
  const places = donnees.lots.map(() => {
    const p = element('div', 'place-lot');
    arrivee.append(p);
    return p;
  });
  const trou = element('div', 'place-lot trou', '?');
  arrivee.append(trou);

  const ranges = [];
  const remettre = () => places.forEach((p, i) => p.replaceChildren(...(ranges[i] ? [ranges[i]] : [])));
  for (const lot of donnees.lots) {
    const b = bouton('', 'lot');
    b.dataset.nombre = String(lot.nombre);
    b.append(dessinLot(lot));
    const emplacement = element('div', 'emplacement-lot');
    emplacement.append(b);
    depart.append(emplacement);
    b.addEventListener('click', () => {
      if (etape !== 0) return;
      const i = ranges.indexOf(b);
      if (i === -1) ranges.push(b);
      else {
        ranges.splice(i, 1);
        emplacement.append(b);
      }
      remettre();
    });
  }

  jeu.append(depart, arrivee);

  // Temps 2 : fabriquer le lot suivant.
  const atelier = element('div', 'atelier');
  const seau = element('div', 'seau petit-seau');
  seau.innerHTML = SEAU;
  const objets = [];

  const ouvrirAtelier = () => {
    depart.remove();
    jeu.classList.add('temps-2');
    trou.classList.add('actif');
    jeu.append(atelier);
    atelier.append(seau);
    requestAnimationFrame(() => {
      const ajouter = (classe, dessin, x, y) => {
        const o = element('div', `objet ${classe}`);
        o.innerHTML = dessin;
        o.style.left = `${x}px`;
        o.style.top = `${y}px`;
        rendreDeplacable(o, atelier, (obj) => obj.classList.toggle('dans-le-seau', estDans(obj, seau)));
        atelier.append(o);
        objets.push(o);
      };
      // Les filets en deux rangées à gauche, les coquillages seuls au milieu, le seau à droite.
      for (let i = 0; i < donnees.filets; i++) ajouter('filet', FILET, 8 + (i % 4) * 84, 8 + Math.floor(i / 4) * 84);
      for (let i = 0; i < donnees.seuls; i++) ajouter('coquillage', COQUILLAGE, 370 + (i % 5) * 60, 8 + Math.floor(i / 5) * 60);
    });
  };

  return {
    get etape() {
      return etape;
    },
    passerEtape() {
      etape = 1;
      ouvrirAtelier();
    },
    lireReponse: () => ({
      ordre: ranges.map((b) => Number(b.dataset.nombre)),
      filets: objets.filter((o) => o.classList.contains('filet') && o.classList.contains('dans-le-seau')).length,
      seuls: objets.filter((o) => o.classList.contains('coquillage') && o.classList.contains('dans-le-seau')).length,
    }),
  };
}
