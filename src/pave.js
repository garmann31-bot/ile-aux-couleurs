import { element, bouton } from './ui.js';

// Un pavé de chiffres à gros boutons, pour écrire un nombre.
// Renvoie l'élément à afficher et une fonction qui lit le nombre tapé (ou null).
export function creerPave({ chiffresMax = 2 } = {}) {
  const pave = element('div', 'pave');
  const ecran = element('div', 'pave-ecran', '');
  ecran.setAttribute('aria-live', 'polite');
  let saisie = '';

  const afficher = () => {
    ecran.textContent = saisie || ' ';
    ecran.classList.toggle('vide', saisie === '');
  };

  const touches = element('div', 'pave-touches');
  for (const c of ['1', '2', '3', '4', '5', '6', '7', '8', '9']) {
    touches.append(
      bouton(c, 'pave-touche', () => {
        if (saisie.length < chiffresMax) saisie = saisie === '0' ? c : saisie + c;
        afficher();
      }),
    );
  }
  const effacer = bouton('⌫', 'pave-touche pave-effacer', () => {
    saisie = saisie.slice(0, -1);
    afficher();
  });
  effacer.setAttribute('aria-label', 'Effacer');
  const zero = bouton('0', 'pave-touche', () => {
    if (saisie.length < chiffresMax && saisie !== '0') saisie += '0';
    afficher();
  });
  touches.append(effacer, zero, element('span'));

  pave.append(ecran, touches);
  afficher();
  return { element: pave, lire: () => (saisie === '' ? null : Number(saisie)) };
}
