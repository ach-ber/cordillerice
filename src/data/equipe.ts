import type { Lang } from '../i18n/utils';

type T = Record<Lang, string>;
export interface Membre { nom: string; ville: string; ecole: string; domaine: T; titre: T; texte: T }

export const equipe: Membre[] = [
  {
    nom: 'Maud Bernat',
    ville: 'La Rochelle',
    ecole: 'École des Mines',
    domaine: { fr: 'Glaciologie', en: 'Glaciology' },
    titre: { fr: 'Je pars pour observer', en: 'I travel to observe' },
    texte: {
      fr: "Ce projet, c'est pour moi l'opportunité d'explorer des environnements glaciaires tous uniques, et de contempler la nature qui s'est approprié ces endroits pourtant hostiles. J'aspire également à développer mes connaissances en apprenant les techniques des scientifiques et des acteurs locaux. Il me tient à cœur de rapporter ces savoirs avec détail afin de mettre en valeur la richesse de ces observations.",
      en: "For me, this project is an opportunity to explore unique glacial environments, and to contemplate the nature that has made these hostile places its own. I also hope to develop my knowledge by learning techniques from scientists and local players. I'm keen to report this knowledge in detail, so as to highlight the richness of my observations.",
    },
  },
  {
    nom: 'Gaston Bidou',
    ville: 'Paris',
    ecole: 'École polytechnique',
    domaine: { fr: 'Hydrodynamique numérique', en: 'Computational fluid dynamics' },
    titre: { fr: 'Je pars pour apprendre', en: 'I travel to learn' },
    texte: {
      fr: "Ayant randonné pendant des années en montagne, j’ai développé une affection pour ces géantes de pierre et de glace. Je veux les protéger à travers mon travail, ce qui nécessite avant tout de les comprendre au-delà de ce que des cours ont pu m’apporter. Pour cela, je souhaite apprendre auprès de scientifiques et de montagnard·es pour prendre la pleine mesure de la richesse de ces environnements et sociétés.",
      en: 'Having hiked for years in the mountains, I have developed an affection for these giants of stone and ice. I want to protect them through my work, which requires first of all to understand them beyond what courses could bring me. For this, I wish to learn from scientists and mountain people to take the full measure of the richness of these environments and societies.',
    },
  },
  {
    nom: 'Emma Denise',
    ville: 'Goulven, Finistère',
    ecole: 'AgroParisTech',
    domaine: { fr: 'Environnement forestier', en: 'Forest environment' },
    titre: { fr: 'Je pars pour échanger', en: 'I travel to exchange' },
    texte: {
      fr: "Les rencontres que j’ai pu faire par le biais d’expériences passées, au fil de mes années d’études ou au détour d’un chemin, ont toutes contribué à forger ma vision du monde. Lors de ce voyage, échanger sera pour moi la meilleure manière de m’ouvrir aux autres et de découvrir des modes de vie différents du mien. Je souhaite écouter les besoins des un·es et recevoir les conseils des autres, pour faire un pas de plus dans le milieu montagnard, la glaciologie étant une science que je ne connais que par le biais de lectures ou de documentaires.",
      en: 'The encounters I have made through past experiences, over the course of my years of study or along a path, have all contributed to shaping my worldview. During this trip, exchanging will be the best way for me to open up to others and discover lifestyles different from mine. I want to listen to the needs of some and receive advice from others, to take one more step into the mountain environment, glaciology being a science that I only know through readings or documentaries.',
    },
  },
  {
    nom: 'Domitille Dufour',
    ville: 'Grenoble',
    ecole: 'ENS Ulm',
    domaine: { fr: 'Géosciences', en: 'Geosciences' },
    titre: { fr: 'Je pars pour transmettre', en: 'I travel to pass on' },
    texte: {
      fr: "J’aime partager mon goût pour les sciences et j’envisage de me consacrer à l’enseignement. Je rejoins donc le projet pour faire découvrir le quotidien des chercheur·es, sensibiliser au réchauffement climatique et encourager les filles vers les métiers de la science. J’ai passé mon enfance en montagne, les massifs grenoblois n’ont presque plus de secrets pour moi. Je ne peux pas rater l’occasion de découvrir des montagnes plus éloignées !",
      en: "I love sharing my love of science, and I'm planning to go into teaching. So I'm joining the project to help people discover the daily lives of researchers, raise awareness of global warming and encourage girls to take up careers in science. I spent my childhood in the mountains, so the mountains of Grenoble hold almost no secrets for me. I can't miss the opportunity to discover mountains further afield!",
    },
  },
];
