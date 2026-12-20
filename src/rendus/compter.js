import { element } from '../ui.js';
import { COQUILLAGE, FILET } from '../dessins.js';
import { creerPave } from '../pave.js';

// Un lot de filets et de coquillages à compter, et le pavé pour écrire le total.
export function afficherCompter(jeu, { donnees }) {
  jeu.classList.add('zone-jeu-compter');
  const lot = element('div', 'lot-a-compter');
  const filets = element('div', 'filets-a-compter');
  for (let i = 0; i < donnees.filets; i++) {
    const f = element('span', 'grand-filet');
    f.innerHTML = FILET;
    filets.append(f);
  }
  const seuls = element('div', 'seuls-a-compter');
  for (let i = 0; i < donnees.seuls; i++) {
    const c = element('span', 'grand-coquillage');
    c.innerHTML = COQUILLAGE;
    seuls.append(c);
  }
  lot.append(filets, seuls);

  const pave = creerPave({ chiffresMax: 2 });
  jeu.append(lot, pave.element);
  return { lireReponse: pave.lire };
}
