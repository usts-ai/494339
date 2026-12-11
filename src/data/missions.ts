export type MissionStatus = 'disponible' | 'programmee' | 'urgente' | 'demandee';

export interface Mission {
  id: string;
  title: string;
  category: string;
  description: string;
  price: number;
  address: string;
  city: string;
  distance: number;
  status: MissionStatus;
  rating: number;
  reviews: number;
  image: string;
  x: number;
  y: number;
  author: string;
  authorAvatar: string;
}

export const STATUS_META: Record<
  MissionStatus,
  { label: string; color: string; glow: string }
> = {
  disponible: { label: 'Disponible', color: '#4CAF50', glow: 'rgba(76,175,80,0.55)' },
  programmee: { label: 'Programmée', color: '#00AEEF', glow: 'rgba(0,174,239,0.55)' },
  urgente: { label: 'Urgente', color: '#FF6F00', glow: 'rgba(255,111,0,0.55)' },
  demandee: { label: 'Très demandée', color: '#E60023', glow: 'rgba(230,0,35,0.55)' },
};

export const missions: Mission[] = [
  {
    id: 'm1',
    title: 'Fuite sous évier — intervention rapide',
    category: 'Plomberie',
    description:
      'Fuite importante sous l’évier de la cuisine. Remplacement du siphon et contrôle des joints. Accès facile, outils de base présents.',
    price: 85,
    address: '12 rue des Lilas',
    city: 'Lyon 3e',
    distance: 0.8,
    status: 'urgente',
    rating: 4.8,
    reviews: 24,
    image:
      'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=900&q=80',
    x: 42,
    y: 38,
    author: 'Camille R.',
    authorAvatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'm2',
    title: 'Installation de prises et luminaires',
    category: 'Électricité',
    description:
      'Pose de 4 prises murales et 2 luminaires LED dans un salon rénové. Tableau électrique neuf, normes NFC 15-100 à respecter.',
    price: 160,
    address: '8 avenue Jean Jaurès',
    city: 'Villeurbanne',
    distance: 2.1,
    status: 'disponible',
    rating: 4.9,
    reviews: 41,
    image:
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80',
    x: 58,
    y: 52,
    author: 'Marc D.',
    authorAvatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'm3',
    title: 'Déménagement studio 25 m²',
    category: 'Déménagement',
    description:
      'Aide au déménagement d’un studio meublé. 2ème étage sans ascenseur. Camionnette fournie. Durée estimée 3 heures.',
    price: 120,
    address: '45 cours Vitton',
    city: 'Lyon 6e',
    distance: 1.4,
    status: 'demandee',
    rating: 4.6,
    reviews: 18,
    image:
      'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=900&q=80',
    x: 35,
    y: 62,
    author: 'Léa M.',
    authorAvatar:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'm4',
    title: 'Montage de meubles cuisine',
    category: 'Bricolage',
    description:
      'Assemblage et fixation d’une cuisine Ikea complète (bas + haut). Niveau et perçage mur béton. Photos du plan fournies.',
    price: 200,
    address: '3 place Bellecour',
    city: 'Lyon 2e',
    distance: 3.2,
    status: 'programmee',
    rating: 4.7,
    reviews: 33,
    image:
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80',
    x: 48,
    y: 28,
    author: 'Thomas B.',
    authorAvatar:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'm5',
    title: 'Peinture salon et couloir',
    category: 'Peinture',
    description:
      'Deux couches de peinture acrylique mate. Protection sol et meubles incluse côté client. Surface ≈ 45 m².',
    price: 280,
    address: '27 rue Garibaldi',
    city: 'Lyon 7e',
    distance: 2.7,
    status: 'disponible',
    rating: 4.5,
    reviews: 12,
    image:
      'https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?auto=format&fit=crop&w=900&q=80',
    x: 68,
    y: 44,
    author: 'Nadia K.',
    authorAvatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'm6',
    title: 'Réparation robinetterie salle de bain',
    category: 'Plomberie',
    description:
      'Remplacement mitigeur douche et joint silicone. Fuite légère depuis 2 jours. Accès parking possible.',
    price: 95,
    address: '19 quai Saint-Vincent',
    city: 'Lyon 1er',
    distance: 1.1,
    status: 'urgente',
    rating: 4.9,
    reviews: 56,
    image:
      'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80',
    x: 28,
    y: 45,
    author: 'Hugo P.',
    authorAvatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'm7',
    title: 'Dépannage porte blindée',
    category: 'Serrurerie',
    description:
      'Porte d’entrée bloquée, cylindre européen. Intervention souhaitée dans la journée. Devis sur place accepté.',
    price: 110,
    address: '56 boulevard de la Croix-Rousse',
    city: 'Lyon 4e',
    distance: 4.0,
    status: 'demandee',
    rating: 4.4,
    reviews: 9,
    image:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80',
    x: 72,
    y: 30,
    author: 'Sophie L.',
    authorAvatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'm8',
    title: 'Réparation volets roulants',
    category: 'Bricolage',
    description:
      'Deux volets électriques bloqués. Remplacement possible des moteurs Somfy. Diagnostic inclus.',
    price: 140,
    address: '91 rue de Marseille',
    city: 'Lyon 7e',
    distance: 3.5,
    status: 'programmee',
    rating: 4.8,
    reviews: 21,
    image:
      'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=900&q=80',
    x: 55,
    y: 70,
    author: 'Antoine V.',
    authorAvatar:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80',
  },
];

export const categories = [
  'Tous',
  'Plomberie',
  'Électricité',
  'Déménagement',
  'Bricolage',
  'Peinture',
  'Serrurerie',
];

export const stats = [
  { label: 'Missions actives', value: '2 480', suffix: '+' },
  { label: 'Prestataires vérifiés', value: '1 250', suffix: '+' },
  { label: 'Avis clients', value: '4.8', suffix: '/5' },
  { label: 'Villes couvertes', value: '38', suffix: '' },
];
