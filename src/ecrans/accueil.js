import { element, bouton } from '../ui.js';

export function accueil(zone, nav) {
  const ecran = element('section', 'ecran ecran-accueil');
  ecran.append(
    element('h1', 'titre', "L'île aux couleurs"),
    element('p', 'sous-titre', "L'île perd ses couleurs… Aide l'axolotl à les ranimer !"),
    bouton('Jouer', 'bouton-principal', () => nav.aller('carte')),
  );
  zone.append(ecran);
}
