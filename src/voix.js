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
  const francaises = voix.filter((v) => v.lang?.toLowerCase().startsWith('fr'));
  voixChoisie =
    francaises.find((v) => v.lang === 'fr-FR' && /google/i.test(v.name)) ??
    francaises.find((v) => v.lang === 'fr-FR') ??
    francaises[0] ??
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
  if (v) phrase.voice = v;
  phrase.lang = v?.lang ?? 'fr-FR';
  phrase.rate = 0.95;
  phrase.pitch = 1.1;
  speechSynthesis.speak(phrase);
}

export function taire() {
  if (voixDisponible()) speechSynthesis.cancel();
}
