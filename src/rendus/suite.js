import { element, bouton } from '../ui.js';
import { MOTIFS } from '../dessins.js';

// Une suite avec une case « ? » à la fin, et trois choix à toucher.
export function afficherSuite(jeu, { donnees }) {
  jeu.classList.add('zone-jeu-suite');
  const dessiner = (valeur) => {
    const c = element('div', `case-suite ${donnees.genre}`);
    if (donnees.genre === 'motifs') c.innerHTML = MOTIFS[valeur];
    else c.textContent = String(valeur);
    return c;
  };

  const suite = element('div', 'suite');
  for (const v of donnees.suite) suite.append(dessiner(v));
  const trou = element('div', 'case-suite trou', '?');
  suite.append(trou);

  const choix = element('div', 'choix');
  let choisi = null;
  const boutons = donnees.choix.map((v) => {
    const b = bouton('', `bouton-choix ${donnees.genre}`);
    if (donnees.genre === 'motifs') b.innerHTML = MOTIFS[v];
    else b.textContent = String(v);
    b.addEventListener('click', () => {
      choisi = v;
      boutons.forEach((x) => x.classList.toggle('choisi', x === b));
      trou.replaceChildren(dessiner(v));
      trou.classList.add('rempli');
    });
    choix.append(b);
    return b;
  });

  jeu.append(suite, choix);
  return { lireReponse: () => choisi };
}
