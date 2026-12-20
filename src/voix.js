// La voix de l'axolotl : la synthèse vocale intégrée au navigateur, en français.

let voixChoisie = null;

function chargerVoix() {
  const voix = speechSynthesis.getVoices();
  if (voix.length) return Promise.resolve(voix);
  // Sur Android, la liste des voix arrive parfois un peu après le chargement.
  return new Promise((resoudre) => {
    const fin = () => resoudre(speechSynthesis.getVoices());
    speechSynthesis.addEventListener('voiceschanged', fin, { once: true });
    setTimeout(fin, 1500);
  });
}

async function trouverVoixFrancaise() {
  if (voixChoisie) return voixChoisie;
  const voix = await chargerVoix();
  // Android écrit parfois « fr_FR » au lieu de « fr-FR » : on uniformise.
  const langue = (v) => (v.lang ?? '').replace('_', '-').toLowerCase();
  const francaises = voix.filter((v) => langue(v).startsWith('fr'));
  const deFrance = francaises.filter((v) => langue(v) === 'fr-fr');
  voixChoisie =
    deFrance.find((v) => v.localService) ??
    deFrance[0] ??
    francaises.find((v) => !/ca|be|ch/.test(langue(v).slice(3))) ??
    null;
  return voixChoisie;
}

export function voixDisponible() {
  return 'speechSynthesis' in window;
}

export async function nomDeLaVoix() {
  if (!voixDisponible()) return 'aucune synthèse vocale';
  const v = await trouverVoixFrancaise();
  return v ? `${v.name} (${v.lang})` : 'aucune voix française trouvée';
}

export async function dire(texte) {
  if (!voixDisponible()) return;
  speechSynthesis.cancel();
  const phrase = new SpeechSynthesisUtterance(texte);
  const v = await trouverVoixFrancaise();
  // Toujours le français de France, même si aucune voix précise n'a été trouvée.
  if (v) phrase.voice = v;
  phrase.lang = 'fr-FR';
  phrase.rate = 0.9;
  phrase.pitch = 1.0;
  speechSynthesis.speak(phrase);
}

export function taire() {
  if (voixDisponible()) speechSynthesis.cancel();
}
