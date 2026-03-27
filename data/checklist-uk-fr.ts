import { CheckCategory } from './types';

export const checklistUKFR: CheckCategory[] = [
  {
    id: 'customs-docs',
    title: 'Export Documents (UK)',
    emoji: '📋',
    items: [
      {
        id: 'uk-export-dec',
        label: 'UK Export Declaration (CHIEF/CDS)',
        detail:
          "Déclaration d'exportation UK obligatoire via le Customs Declaration Service (CDS) ou CHIEF. Génère un MRN UK côté export.",
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'FileCheck',
      },
      {
        id: 'ss-declaration',
        label: 'S&S Declaration (Safety & Security UK Export)',
        detail:
          "Exit Summary Declaration obligatoire pour la sécurité côté UK. À soumettre avant départ via GVMS ou CDS.",
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'FileCheck',
      },
      {
        id: 'ens',
        label: 'ENS (Entry Summary Declaration UE)',
        detail:
          "Entry Summary Declaration côté Union Européenne pour la sécurité à l'entrée en France. À pré-notifier via ICS2.",
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'FileText',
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
          "Indique valeur, nature, pays d'origine des marchandises. Indispensable pour le dédouanement FR/UE.",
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
        id: 'eur1',
        label: '[Selon marchandise] Certificat EUR.1 / REX',
        detail:
          "Preuve d'origine préférentielle pour bénéficier des tarifs réduits post-Brexit (Accord TCA).",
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
        id: 'ipaffs',
        label: '[Produits animaux] Pré-notification IPAFFS',
        detail:
          "Import of Products, Animals, Food and Feed System. Pré-notification obligatoire pour les produits d'origine animale exportés du UK vers l'UE.",
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'HeartPulse',
      },
      {
        id: 'phyto',
        label: '[Végétaux] Certificat phytosanitaire UK',
        detail:
          "Obligatoire pour les végétaux, plants, semences à destination de l'UE. Délivré par l'APHA (Animal and Plant Health Agency).",
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'Leaf',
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
        label: 'Passeport valide (ou CNI pour citoyens UE)',
        detail:
          "Contrôle PAF français à l'arrivée. Les citoyens UE présentent passeport ou CNI valide. Vérifier la date d'expiration.",
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'User',
      },
      {
        id: 'driving-license',
        label: 'Permis de conduire valide (catégorie C/CE)',
        detail:
          'Permis UK reconnu dans UE. Depuis Brexit, le permis UK peut nécessiter un permis international dans certains pays UE.',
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
          'Licence ECMT ou accord bilatéral requis pour les transporteurs UK opérant en UE post-Brexit.',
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
          "Inspecter l'intégralité de la bâche : dessus, côtés, fond de bâche. Toute déchirure même petite peut être pénalisée.",
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'ShieldAlert',
      },
      {
        id: 'tarp-cords',
        label: 'Fils de tilt / lacets de bâche intacts et en place',
        detail:
          "Les fils de tilt (tilt cords) scellent la bâche. Ils doivent être présents et non sectionnés.",
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'Link',
      },
      {
        id: 'padlock',
        label: 'Cadenas de porte(s) verrouillé(s)',
        detail:
          "Les portes arrière et latérales doivent être fermées à clé. Utiliser un cadenas de qualité (résistant à la découpe).",
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'Lock',
      },
      {
        id: 'customs-seal',
        label: 'Scellé douanier présent et intact (si apposé)',
        detail:
          "Si un scellé a été apposé par la douane, vérifier qu'il est intact. Un scellé rompu déclenche un contrôle immédiat.",
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'ShieldCheck',
      },
      {
        id: 'physical-inspection',
        label: 'Inspection physique du chargement effectuée',
        detail:
          "Avant de partir, inspecter physiquement l'intérieur : dessous du camion, habitacle, coffres latéraux, espaces sous la remorque.",
        severity: 'blocking',
        status: 'unchecked',
        iconName: 'Search',
      },
      {
        id: 'undercarriage',
        label: 'Dessous du châssis inspecté',
        detail:
          "Utiliser un miroir télescopique ou une lampe. Recommandé : inspecter après tout arrêt prolongé en zone à risque.",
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
          "Attention : les limites de poids diffèrent. France : 40 tonnes standard. Vérifier restrictions selon itinéraire.",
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
    title: 'Arrivée au Port (UK)',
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
        id: 'uk-border-check',
        label: 'Contrôle Border Force UK effectué',
        detail:
          "Présenter les documents au Border Force UK avant embarquement. Vérifier que le statut de sortie est validé.",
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
