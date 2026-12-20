import './style.css';
import { enregistrer, demarrer } from './navigation.js';
import { accueil } from './ecrans/accueil.js';
import { carte } from './ecrans/carte.js';
import { plage } from './ecrans/plage.js';
import { enigme } from './ecrans/enigme.js';

enregistrer('accueil', accueil);
enregistrer('carte', carte);
enregistrer('plage', plage);
enregistrer('enigme', enigme);

demarrer(document.querySelector('#app'), 'accueil');
