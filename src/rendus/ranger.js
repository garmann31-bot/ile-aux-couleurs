import { element, bouton } from '../ui.js';
import { COQUILLAGE } from '../dessins.js';

// Toucher les tas dans l'ordre : chaque tas touché va dans la rangée du bas.
// Toucher un tas déjà rangé le remet à sa place.
export function afficherRanger(jeu, { donnees }) {
  jeu.classList.add('zone-jeu-ranger');
  jeu.style.setProperty('--nombre-tas', donnees.tas.length);
  const depart = element('div', 'rangee-tas');
  const arrivee = element('div', 'rangee-rangee');
  const legende = element('div', 'legende-rangee');
  legende.append(element('span', null, 'plus petit'), element('span', null, 'plus grand'));

  const places = donnees.tas.map(() => {
    const p = element('div', 'place-vide');
    arrivee.append(p);
    return p;
  });

  const rangees = [];
  const remettre = () => {
    places.forEach((p, i) => {
      p.replaceChildren();
      if (rangees[i]) p.append(rangees[i]);
    });
  };

  for (const n of donnees.tas) {
    const tas = bouton('', 'tas');
    tas.innerHTML = `${COQUILLAGE}<span class="nombre">${n}</span>`;
    tas.dataset.nombre = String(n);
    const emplacement = element('div', 'emplacement-tas');
    emplacement.append(tas);
    depart.append(emplacement);
    tas.addEventListener('click', () => {
      const i = rangees.indexOf(tas);
      if (i === -1) {
        rangees.push(tas);
      } else {
        rangees.splice(i, 1);
        emplacement.append(tas);
      }
      remettre();
    });
  }

  jeu.append(depart, arrivee, legende);
  return { lireReponse: () => rangees.map((t) => Number(t.dataset.nombre)) };
}
