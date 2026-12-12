/**
 * Symboles normalisés
 *
 * Dessins SVG des symboles (viewBox 0 0 120 80).
 */

const SYM = [
  {
    id: 'no',
    n: 'Contact à fermeture (NO) / interrupteur',
    c: 'Schéma',
    d: '<path d="M8 40H44M44 40L78 22M80 40H112"/><path d="M80 40V34"/>'
  },
  {
    id: 'nc',
    n: 'Contact à ouverture (NC)',
    c: 'Schéma',
    d: '<path d="M8 40H44M44 40L88 28M82 40V25M82 40H112"/>'
  },
  {
    id: 'bp',
    n: 'Bouton poussoir à fermeture (marche)',
    c: 'Schéma',
    d: '<path d="M8 56H44M44 56L78 38M80 56H112M80 56V50"/><path d="M61 47V18" stroke-dasharray="4 4"/><path d="M50 10V18H72V10"/>'
  },
  {
    id: 'bpnc',
    n: 'Bouton poussoir à ouverture (arrêt)',
    c: 'Schéma',
    d: '<path d="M8 56H44M44 56L88 44M82 56V41M82 56H112"/><path d="M63 50V18" stroke-dasharray="4 4"/><path d="M52 10V18H74V10"/>'
  },
  {
    id: 'au',
    n: "Arrêt d'urgence (coup de poing)",
    c: 'Schéma',
    d: '<path d="M8 60H44M44 60L88 48M82 60V45M82 60H112"/><path d="M63 54V24" stroke-dasharray="4 4"/><path d="M48 24A15 13 0 0 1 78 24Z"/>'
  },
  {
    id: 'inv',
    n: 'Contact inverseur (va-et-vient)',
    c: 'Schéma',
    d: '<path d="M8 40H42M42 40L80 24M78 22H112M78 58H112M78 58V50"/>'
  },
  {
    id: 'lampe',
    n: 'Lampe / voyant de signalisation',
    c: 'Schéma',
    d: '<circle cx="60" cy="40" r="18"/><path d="M47 27L73 53M73 27L47 53M8 40H42M78 40H112"/>'
  },
  {
    id: 'fusible',
    n: 'Fusible',
    c: 'Schéma',
    d: '<rect x="38" y="30" width="44" height="20"/><path d="M8 40H112"/>'
  },
  {
    id: 'disj',
    n: 'Disjoncteur',
    c: 'Schéma',
    d: '<path d="M8 40H44M44 40L78 22M80 40H112M74 34L86 46M86 34L74 46"/>'
  },
  { id: 'sect', n: 'Sectionneur', c: 'Schéma', d: '<path d="M8 40H44M44 40L78 22M80 40H112M80 32V48"/>' },
  {
    id: 'ddr',
    n: 'Dispositif différentiel (DDR)',
    c: 'Schéma',
    d: '<path d="M8 30H48M48 30L80 14M82 30H112"/><ellipse cx="28" cy="30" rx="7" ry="15"/><path d="M28 45V62H64V22" stroke-dasharray="4 4"/>'
  },
  { id: 'terre', n: 'Prise de terre', c: 'Schéma', d: '<path d="M60 8V40M38 40H82M45 50H75M52 60H68"/>' },
  {
    id: 'masse',
    n: 'Masse (châssis)',
    c: 'Schéma',
    d: '<path d="M60 10V42M38 42H82M44 42L36 56M60 42L52 56M76 42L68 56"/>'
  },
  {
    id: 'bobine',
    n: 'Bobine de contacteur / relais',
    c: 'Schéma',
    d: '<rect x="40" y="24" width="40" height="32"/><path d="M60 4V24M60 56V76"/><text x="84" y="20" font-size="11" fill="currentColor" stroke="none">A1</text><text x="84" y="72" font-size="11" fill="currentColor" stroke="none">A2</text>'
  },
  {
    id: 'therm',
    n: 'Relais thermique (élément de protection)',
    c: 'Schéma',
    d: '<rect x="36" y="22" width="48" height="36"/><path d="M60 4V22M60 58V76M46 46H54V32H66V46H74"/>'
  },
  {
    id: 'mot3',
    n: 'Moteur triphasé',
    c: 'Schéma',
    d: '<circle cx="60" cy="42" r="24"/><text x="60" y="44" font-size="20" text-anchor="middle" fill="currentColor" stroke="none" font-weight="700">M</text><text x="60" y="60" font-size="11" text-anchor="middle" fill="currentColor" stroke="none">3~</text><path d="M60 2V18"/>'
  },
  {
    id: 'transfo',
    n: 'Transformateur',
    c: 'Schéma',
    d: '<circle cx="48" cy="40" r="18"/><circle cx="72" cy="40" r="18"/><path d="M8 40H30M90 40H112"/>'
  },
  {
    id: 'resist',
    n: 'Résistance',
    c: 'Schéma',
    d: '<rect x="36" y="32" width="48" height="16"/><path d="M8 40H36M84 40H112"/>'
  },
  { id: 'cond', n: 'Condensateur', c: 'Schéma', d: '<path d="M8 40H54M54 20V60M66 20V60M66 40H112"/>' },
  {
    id: 'induct',
    n: 'Bobine (inductance)',
    c: 'Schéma',
    d: '<path d="M8 40H28A8 8 0 0 1 44 40A8 8 0 0 1 60 40A8 8 0 0 1 76 40A8 8 0 0 1 92 40H112"/>'
  },
  {
    id: 'diode',
    n: 'Diode',
    c: 'Schéma',
    d: '<path d="M8 40H46M76 40H112M76 24V56"/><path d="M46 24V56L76 40Z"/>'
  },
  {
    id: 'led',
    n: 'Diode électroluminescente (LED)',
    c: 'Schéma',
    d: '<path d="M8 46H46M76 46H112M76 30V62"/><path d="M46 30V62L76 46Z"/><path d="M66 22L80 8M74 8H80V14M78 26L92 12M86 12H92V18"/>'
  },
  {
    id: 'pile',
    n: 'Pile / accumulateur',
    c: 'Schéma',
    d: '<path d="M8 40H54M54 22V58M66 31V49M66 40H112"/><text x="42" y="20" font-size="12" fill="currentColor" stroke="none">+</text>'
  },
  {
    id: 'voltm',
    n: 'Voltmètre',
    c: 'Schéma',
    d: '<circle cx="60" cy="40" r="20"/><text x="60" y="47" font-size="20" text-anchor="middle" fill="currentColor" stroke="none" font-weight="700">V</text><path d="M8 40H40M80 40H112"/>'
  },
  {
    id: 'amperm',
    n: 'Ampèremètre',
    c: 'Schéma',
    d: '<circle cx="60" cy="40" r="20"/><text x="60" y="47" font-size="20" text-anchor="middle" fill="currentColor" stroke="none" font-weight="700">A</text><path d="M8 40H40M80 40H112"/>'
  },
  {
    id: 'sourceac',
    n: 'Source de tension alternative',
    c: 'Schéma',
    d: '<circle cx="60" cy="40" r="20"/><path d="M48 40C52 30 56 30 60 40S68 50 72 40M8 40H40M80 40H112"/>'
  },
  {
    id: 'sonn',
    n: 'Sonnerie',
    c: 'Schéma',
    d: '<path d="M38 46A22 22 0 0 1 82 46Z"/><path d="M50 46V72M70 46V72"/>'
  },
  {
    id: 'p_app',
    n: 'Applique murale (plan)',
    c: 'Plan',
    d: '<path d="M16 14V66" stroke-width="6"/><path d="M19 40H44"/><circle cx="60" cy="40" r="15"/><path d="M49 29L71 51M71 29L49 51"/>'
  },
  {
    id: 'p_inter',
    n: 'Interrupteur simple (plan)',
    c: 'Plan',
    d: '<circle cx="46" cy="52" r="7" fill="currentColor"/><path d="M51 47L80 18M80 18L88 26"/>'
  },
  {
    id: 'p_double',
    n: 'Interrupteur double allumage (plan)',
    c: 'Plan',
    d: '<circle cx="44" cy="54" r="7" fill="currentColor"/><path d="M48 48L74 22L82 30M54 54L80 28L88 36"/>'
  },
  {
    id: 'p_vv',
    n: 'Interrupteur va-et-vient (plan)',
    c: 'Plan',
    d: '<circle cx="60" cy="40" r="7" fill="currentColor"/><path d="M65 35L88 12L96 20M55 45L32 68L24 60"/>'
  },
  {
    id: 'p_bp',
    n: 'Bouton poussoir (plan)',
    c: 'Plan',
    d: '<circle cx="60" cy="40" r="15"/><circle cx="60" cy="40" r="5" fill="currentColor"/>'
  },
  {
    id: 'p_prise',
    n: 'Prise de courant 2P+T (plan)',
    c: 'Plan',
    d: '<path d="M20 68H100" stroke-width="6"/><path d="M60 65V48M40 48A20 20 0 0 1 80 48Z"/><path d="M48 22H72"/>'
  },
  {
    id: 'p_tab',
    n: 'Tableau de répartition (plan)',
    c: 'Plan',
    d: '<rect x="30" y="22" width="60" height="36"/><path d="M30 58L90 22V58Z" fill="currentColor"/>'
  }
];
const symSvg = (s, cls = '') =>
  `<svg class="sym ${cls}" viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-label="${s.n}">${s.d}</svg>`;
