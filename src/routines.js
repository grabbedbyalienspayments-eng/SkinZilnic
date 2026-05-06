// dayIndex: 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat

export const DAYS = ['Duminică', 'Luni', 'Marți', 'Miercuri', 'Joi', 'Vineri', 'Sâmbătă']
export const DAYS_SHORT = ['Dum', 'Lun', 'Mar', 'Mie', 'Joi', 'Vin', 'Sâm']

// Steps for morning (AM) - same every day
const AM_BASE = [
  { id: 'am_wash', label: 'Spălat pe față', note: 'Apă rece / cleanser blând' },
  { id: 'am_patches', label: 'Eye patches cofeină', note: '10–15 min, pui primele și faci altceva' },
  { id: 'am_vitc', label: 'Ser Vitamina C', note: 'Pe toată fața, 3–5 min să se absoarbă' },
  { id: 'am_nia', label: 'Niacinamide 10%', note: 'Peste Vitamina C' },
  { id: 'am_ha', label: 'Hyaluronic Acid 5%', note: 'Pe față ușor umedă' },
  { id: 'am_cera', label: 'Ceramide Cream', note: 'Moisturizer' },
  { id: 'am_spf', label: 'SPF 50', note: 'Ultimul pas — nu sări niciodată afară' },
]

const PM_GLYCOLIC = [
  { id: 'pm_wash', label: 'Dublu curățare', note: 'Micellar/ulei → cleanser' },
  { id: 'pm_gly', label: 'Glycolic Acid 20%', note: 'Pe față uscată! 5–10 min, clătești' },
  { id: 'pm_cica', label: 'Cicaplast Baume B5', note: 'Calmează post-acid — NU retinal în seara asta' },
]

const PM_RETINAL = [
  { id: 'pm_wash', label: 'Dublu curățare', note: 'Micellar/ulei → cleanser' },
  { id: 'pm_nia', label: 'Niacinamide 10%', note: 'Pregătește pielea, reduce iritația retinalului' },
  { id: 'pm_ha', label: 'Hyaluronic Acid 5%', note: 'Sandwich — primul strat' },
  { id: 'pm_ret', label: 'Retinal', note: 'Sandwich method — aplică peste HA' },
  { id: 'pm_cera', label: 'Ceramide Cream', note: 'Închide sandwich-ul' },
]

const PM_DERMA_NIGHT = [
  { id: 'pm_wash', label: 'Spală cu apă rece / ser fiziologic', note: 'Nu cleanser — pielea e sensibilă' },
  { id: 'pm_ha', label: 'Hyaluronic Acid 5%', note: 'Canalele deschise absorb HA maxim — asta vrei' },
  { id: 'pm_cica', label: 'Cicaplast Baume B5', note: 'Gros, nu subțire. Calmează + sigilează' },
]

const PM_POST_DERMA = [
  { id: 'pm_wash', label: 'Cleanser blând', note: 'Apă caldă, nu fierbinte' },
  { id: 'pm_nia', label: 'Niacinamide 10%', note: 'Calmant, anti-inflamator' },
  { id: 'pm_ha', label: 'Hyaluronic Acid 5%', note: '' },
  { id: 'pm_cera', label: 'Ceramide Cream', note: '' },
]

const PM_SUNDAY_MASK = [
  { id: 'pm_wash', label: 'Dublu curățare', note: '' },
  { id: 'pm_nia', label: 'Niacinamide 10%', note: '' },
  { id: 'pm_ha', label: 'Hyaluronic Acid 5%', note: '' },
  { id: 'pm_cera', label: 'Ceramide Cream', note: '' },
  { id: 'pm_mask', label: 'Mască colagen (sheet mask)', note: '20 min — nu clătești. Ziua de recuperare totală.' },
]

const PM_FRIDAY = [
  { id: 'pm_wash', label: 'Dublu curățare', note: '' },
  { id: 'pm_nia', label: 'Niacinamide 10%', note: '' },
  { id: 'pm_ha', label: 'Hyaluronic Acid 5%', note: '' },
  { id: 'pm_ret', label: 'Retinal', note: 'Sandwich method' },
  { id: 'pm_cera', label: 'Ceramide Cream + capsulă PDRM', note: 'Ideal vineri — ai weekend să se vadă efectul' },
  { id: 'pm_mask', label: 'Sheet mask HA / colagen', note: 'Opțional, 20 min — nu clătești' },
]

// 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
export const ROUTINES = {
  0: { // Sunday - post-derma stamp recovery
    label: 'Duminică',
    tag: 'Post Derma Stamp',
    tagColor: 'pm',
    am: AM_BASE,
    pm: PM_POST_DERMA,
    pmLabel: 'Recovery',
    note: 'Fără activi (acid, retinal, vitamina C). 48h fereastră. HA + Ceramide + Niacinamide doar.',
  },
  1: { // Monday - glycolic
    label: 'Luni',
    tag: 'Glycolic Acid',
    tagColor: 'am',
    am: AM_BASE,
    pm: PM_GLYCOLIC,
    pmLabel: 'Exfoliant',
    note: 'Seara e ziua cu exfoliant chimic. Retinalul e înlocuit cu Cicaplast.',
  },
  2: { // Tuesday - retinal
    label: 'Marți',
    tag: 'Retinal',
    tagColor: 'pm',
    am: AM_BASE,
    pm: PM_RETINAL,
    pmLabel: 'Retinal',
    note: 'Metoda sandwich (HA → retinal → cremă) reduce iritația. Pielea e fresh după ziua de acid.',
  },
  3: { // Wednesday - retinal
    label: 'Miercuri',
    tag: 'Retinal',
    tagColor: 'pm',
    am: AM_BASE,
    pm: PM_RETINAL,
    pmLabel: 'Retinal',
    note: 'Dacă pielea arată sensibilă, înlocuiești retinalul cu Cicaplast și sari o noapte.',
  },
  4: { // Thursday - glycolic
    label: 'Joi',
    tag: 'Glycolic Acid',
    tagColor: 'am',
    am: AM_BASE,
    pm: PM_GLYCOLIC,
    pmLabel: 'Exfoliant',
    note: 'A doua zi de Glycolic. Ritm Luni + Joi evită over-exfolierea.',
  },
  5: { // Friday - retinal + treat
    label: 'Vineri',
    tag: 'Retinal + Treat',
    tagColor: 'success',
    am: AM_BASE,
    pm: PM_FRIDAY,
    pmLabel: 'Tratament complet',
    note: 'Seara de tratament intens. Capsule PDRM + mască pentru weekend.',
  },
  6: { // Saturday - derma stamp
    label: 'Sâmbătă',
    tag: 'Derma Stamp',
    tagColor: 'derma',
    am: AM_BASE,
    pm: PM_DERMA_NIGHT,
    pmLabel: 'Post-Derma',
    note: 'Imediat după Derma Stamp: NIMIC în afară de HA + Cicaplast. Fără acid, retinal, vitamina C.',
  },
}
