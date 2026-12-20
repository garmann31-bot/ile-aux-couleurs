import { element, bouton, boutonRetour } from '../ui.js';
import { zones } from '../donnees.js';

export function carte(zone, nav) {
  const ecran = element('section', 'ecran');
  const entete = element('header', 'entete');
  entete.append(boutonRetour(nav), element('h2', null, "La carte de l'île"));

  const grille = element('div', 'grille-zones');
  for (const z of zones) {
    const carteZone = bouton('', `carte-zone${z.ouverte ? '' : ' fermee'}`, () => {
      if (z.ouverte) nav.aller(z.id);
    });
    carteZone.style.setProperty('--couleur', z.couleur);
    carteZone.disabled = !z.ouverte;
    carteZone.append(
      element('span', 'pastille'),
      element('span', 'nom', z.nom),
      element('span', 'etat', z.ouverte ? 'Ouverte' : '🔒 Fermée'),
    );
    grille.append(carteZone);
  }

  ecran.append(entete, grille);
  zone.append(ecran);
}
