import type { ImageMetadata } from 'astro';
import psl from '../assets/partenaires/psl.webp';
import ey from '../assets/partenaires/ey.webp';
import agro from '../assets/partenaires/agroparistech.webp';
import aulm from '../assets/partenaires/aulm.webp';
import cimeo from '../assets/partenaires/cimeo.webp';
import fondationEng from '../assets/partenaires/fondation-eng.webp';
import fondationMines from '../assets/partenaires/fondation-mines-paristech.webp';
import minesParis from '../assets/partenaires/mines-paris.webp';
import feng from '../assets/partenaires/feng.webp';

// Pour ajouter un partenaire : déposer son logo dans src/assets/partenaires/ puis l'ajouter ici.
export const partenaires: { nom: string; logo: ImageMetadata; url?: string }[] = [
  { nom: 'Université PSL', logo: psl },
  { nom: 'EY', logo: ey },
  { nom: 'AgroParisTech', logo: agro },
  { nom: 'AULM', logo: aulm },
  { nom: 'Cimeo', logo: cimeo },
  { nom: 'Fondation ENG', logo: fondationEng },
  { nom: 'Fondation Mines ParisTech', logo: fondationMines },
  { nom: 'Mines Paris', logo: minesParis },
  { nom: 'FENG', logo: feng },
];
