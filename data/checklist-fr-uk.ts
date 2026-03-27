import { CheckCategory } from './types';

export const checklistFrUK: CheckCategory[] = [
  {
    id: 'customs-docs',
    title: 'Documents Douaniers',
    emoji: '📋',
    items: [
      {
        id: 'mrn',
        label: 'MRN français (ou TAD / TIR / ATA)',
        detail:
          "Movement Reference Number de la déclaration export française. Obligatoire au check-in. Peut être regroupé sous une Enveloppe Logistique (utile pour les groupages multi-MRN).",
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'FileCheck',
      },
      {
        id: 'gmr',
        label: 'GMR britannique (GVMS)',
        detail:
          "Goods Movement Reference — référence UK obligatoire depuis le 01/01/2022. Générée via le portail GVMS (gov.uk). Sans GMR valide, le camion ne peut pas embarquer.",
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'FileCheck',
      },
      {
        id: 'cmr',
        label: 'Lettre de voiture CMR signée',
        detail:
          "Convention relative au Contrat de transport international de Marchandises par Route. Doit être signée par l'expéditeur, le transporteur et le destinataire.",
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'FileText',
      },
      {
        id: 'invoice',
        label: 'Facture commerciale (invoice)',
        detail:
          'Indique valeur, nature, pays d\'origine des marchandises. Indispensable pour le dédouanement UK.',
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'Receipt',
      },
      {
        id: 'packing-list',
        label: 'Packing list / colisage',
        detail:
          'Liste détaillée des colis, poids, dimensions. Demandée si la douane effectue un contrôle physique.',
        severity: 'warning',
        status: 'unchecked',
        iconName: 'ClipboardList',
      },
      {
        id: 'tir-stamp',
        label: '[Si TIR/ATA] Carnet tamponné par la Douane FR',
        detail:
          'Si le transport est sous carnet TIR ou ATA, le tampon de la douane française doit être apposé avant embarquement (bureau douane sur le port, suivre panneaux).',
        severity: 'warning',
        status: 'unchecked',
        iconName: 'Stamp',
      },
      {
        id: 'eur1',
        label: '[Selon marchandise] Certificat EUR.1 / REX / ATR',
        detail:
          'Preuve d\'origine préférentielle pour bénéficier des tarifs réduits post-Brexit (Accord TCA). Nécessaire selon la nature des marchandises.',
        severity: 'warning',
        status: 'unchecked',
        iconName: 'Award',
      },
    ],
  },
  {
    id: 'sanitary',
    title: 'Contrôles Sanitaires & Spéciaux',
    emoji: '🌿',
    items: [
      {
        id: 'phyto',
        label: '[Végétaux] Certificat phytosanitaire',
        detail:
          'Obligatoire pour les végétaux, plants, semences à destination du Royaume-Uni. Délivré par la DRAAF. Le Royaume-Uni contrôle ces marchandises à l\'arrivée.',
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'Leaf',
      },
      {
        id: 'veterinary',
        label: '[Produits animaux] Certificat vétérinaire / CHED',
        detail:
          'Common Health Entry Document requis pour les produits d\'origine animale (viandes, produits laitiers...). Doit être pré-notifié via IPAFFS (UK) avant l\'arrivée.',
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'HeartPulse',
      },
      {
        id: 'adr',
        label: '[Matières dangereuses] Documents ADR complets',
        detail:
          'Code ONU, fiche de sécurité, déclaration du chargeur, formation ADR du chauffeur à jour, signalisation véhicule (plaques oranges, étiquettes de danger).',
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'AlertTriangle',
      },
      {
        id: 'temperature',
        label: '[Frigo] Relevé de température / ATP à jour',
        detail:
          'Pour les denrées sous température dirigée. Le certificat ATP du véhicule doit être en cours de validité.',
        severity: 'warning',
        status: 'unchecked',
        iconName: 'Thermometer',
      },
    ],
  },
  {
    id: 'driver-docs',
    title: 'Documents Conducteur',
    emoji: '🧑‍✈️',
    items: [
      {
        id: 'passport',
        label: 'Passeport valide (ou CNI selon nationalité)',
        detail:
          'Le Royaume-Uni n\'est plus dans l\'espace Schengen. Les citoyens UE doivent présenter un passeport ou une CNI valide. Vérifier la date d\'expiration.',
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'User',
      },
      {
        id: 'driving-license',
        label: 'Permis de conduire valide (catégorie C/CE)',
        detail: 'Permis européen reconnu au Royaume-Uni. Vérifier validité.',
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'CreditCard',
      },
      {
        id: 'tacho',
        label: 'Carte conducteur tachygraphe valide',
        detail:
          'La carte numérique du conducteur doit être valide. Les données des 28 derniers jours peuvent être contrôlées.',
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'Clock',
      },
      {
        id: 'driving-times',
        label: 'Temps de conduite conformes (RSO)',
        detail:
          'Règlement (CE) 561/2006. Max 9h de conduite/jour, 45min de pause après 4h30. Le tachygraphe sera lu en cas de contrôle.',
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'Timer',
      },
      {
        id: 'cabotage',
        label: 'Licences transport / ECMT si nécessaire',
        detail:
          'Licence communautaire de transport, ou licence ECMT selon le cas. Vérifier que les droits de cabotage UK sont couverts.',
        severity: 'warning',
        status: 'unchecked',
        iconName: 'Shield',
      },
    ],
  },
  {
    id: 'vehicle-security',
    title: 'Sécurité Véhicule — Clandestins',
    emoji: '🔒',
    items: [
      {
        id: 'tarp-integrity',
        label: 'Bâche intacte, sans déchirure ni coupure',
        detail:
          "Inspecter l'intégralité de la bâche : dessus, côtés, fond de bâche. Toute déchirure même petite peut être pénalisée. Une bâche endommagée peut aussi indiquer une intrusion récente.",
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'ShieldAlert',
      },
      {
        id: 'tarp-cords',
        label: 'Fils de tilt / lacets de bâche intacts et en place',
        detail:
          "Les fils de tilt (tilt cords) scellent la bâche. Ils doivent être présents et non sectionnés. Leur absence ou rupture est relevée systématiquement au contrôle Border Force.",
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'Link',
      },
      {
        id: 'padlock',
        label: 'Cadenas de porte(s) verrouillé(s)',
        detail:
          "Les portes arrière et latérales doivent être fermées à clé. Utiliser un cadenas de qualité (résistant à la découpe). Exigence légale UK : amende jusqu'à £6 000 pour véhicule non sécurisé.",
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'Lock',
      },
      {
        id: 'customs-seal',
        label: 'Scellé douanier présent et intact (si apposé)',
        detail:
          "Si un scellé a été apposé par la douane, vérifier qu'il est intact. Un scellé rompu déclenche un contrôle immédiat et peut bloquer le chargement.",
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'ShieldCheck',
      },
      {
        id: 'physical-inspection',
        label: 'Inspection physique du chargement effectuée',
        detail:
          "Avant de partir, inspecter physiquement l'intérieur si possible : dessous du camion (miroir ou caméra), habitacle, coffres latéraux, espaces sous la remorque. Des personnes cachées peuvent se trouver dans des zones inattendues.",
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'Search',
      },
      {
        id: 'undercarriage',
        label: 'Dessous du châssis inspecté',
        detail:
          "Utiliser un miroir télescopique ou une lampe. Des clandestins peuvent s'accrocher sous le châssis, dans les longerons ou sur les essieux. Recommandé : inspecter après tout arrêt prolongé en zone à risque.",
        severity: 'warning',
        status: 'unchecked',
        iconName: 'Eye',
      },
    ],
  },
  {
    id: 'vehicle-condition',
    title: 'État Technique du Véhicule',
    emoji: '🚚',
    items: [
      {
        id: 'lights',
        label: 'Feux tous fonctionnels (y compris remorque)',
        detail:
          'Les feux de la remorque sont fréquemment défaillants. Vérifier feux de position, stop, clignotants, feux de gabarit.',
        severity: 'warning',
        status: 'unchecked',
        iconName: 'Lightbulb',
      },
      {
        id: 'tires',
        label: 'Pneumatiques en bon état (profondeur ≥ 1mm)',
        detail:
          'Contrôle fréquent au port. Pression et état des 18 roues à vérifier.',
        severity: 'warning',
        status: 'unchecked',
        iconName: 'CircleDot',
      },
      {
        id: 'load-secure',
        label: 'Chargement arrimé et sécurisé',
        detail:
          "Sangles, coins de cale, filets en place. Une charge mal arrimée peut entraîner un refus d'embarquement.",
        severity: 'warning',
        status: 'unchecked',
        iconName: 'Package',
      },
      {
        id: 'weight',
        label: 'Poids total vérifié (≤ 44t UK, ≤ 40t FR)',
        detail:
          "Attention : les limites de poids diffèrent. Royaume-Uni : 44 tonnes en véhicule 5 essieux. Pont de Cantorbéry : vérifier restrictions locales.",
        severity: 'warning',
        status: 'unchecked',
        iconName: 'Scale3d',
      },
      {
        id: 'fire-extinguisher',
        label: 'Extincteur à bord valide',
        detail: 'Obligatoire. Vérifier date de validité.',
        severity: 'warning',
        status: 'unchecked',
        iconName: 'Flame',
      },
    ],
  },
  {
    id: 'port-checkin',
    title: 'Arrivée au Port',
    emoji: '⚓',
    items: [
      {
        id: 'booking-ref',
        label: 'Référence de réservation ferry / Eurotunnel',
        detail:
          'Numéro de booking de la compagnie maritime (P&O, DFDS, Eurotunnel). Peut être sur papier ou smartphone.',
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'Ticket',
      },
      {
        id: 'eborder-status',
        label: "Statut e-border vérifié (plaque d'immatriculation)",
        detail:
          "Consulter l'app e-border ou les écrans du ferry en renseignant la plaque avant du véhicule. Statut VERT = embarquement direct. Statut ORANGE = contrôle supplémentaire.",
        severity: 'warning',
        status: 'unchecked',
        iconName: 'Wifi',
      },
      {
        id: 'waiting-time',
        label: "Temps d'attente estimé vérifié",
        detail:
          "Consulter les infos trafic port en temps réel (DFDS, P&O apps). Prévoir délais supplémentaires en cas d'alertes sécurité ou météo.",
        severity: 'info',
        status: 'unchecked',
        iconName: 'Clock4',
      },
    ],
  },
];
