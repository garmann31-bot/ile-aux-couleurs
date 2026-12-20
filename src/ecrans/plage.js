import { element, bouton, boutonRetour } from '../ui.js';
import { lieuxPlage } from '../donnees.js';

export function plage(zone, nav) {
  const ecran = element('section', 'ecran ecran-plage');
  const entete = element('header', 'entete');
  entete.append(boutonRetour(nav), element('h2', null, 'La plage'));

  const chemin = element('div', 'chemin-lieux');
  lieuxPlage.forEach((lieu, i) => {
    const b = bouton('', `lieu${lieu.ouvert ? '' : ' fermee'}`, () => {
      if (lieu.ouvert) nav.aller('enigme', { lieu: lieu.id, nomLieu: lieu.nom });
    });
    b.disabled = !lieu.ouvert;
    b.append(
      element('span', 'numero', lieu.id === 'phare' ? '★' : String(i + 1)),
      element('span', 'nom', lieu.nom),
      element('span', 'etat', lieu.ouvert ? 'À toi de jouer' : '🔒'),
    );
    chemin.append(b);
  });

  ecran.append(entete, chemin);
  zone.append(ecran);
}
