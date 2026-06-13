const imgStandard = '/img/targa-plexiglass-singola.jpg'
const imgStandard2 = '/img/targa-varianti-grid.jpg'
const imgPremium = '/img/targa-wall-e-mano.jpg'
const imgPremium2 = '/img/targa-wall-gold-e-green.jpg'
const imgElite = '/img/targa-ftmo-wall-e-myforex.jpg'
const imgElite2 = '/img/certificato-ftmo.jpg'

export interface Product {
  slug: string
  name: string
  tag: string
  tagline: string
  desc: string
  longDesc: string
  price: number
  images: string[]
  size: string
  material: string
  features: string[]
  highlight: boolean
  shopifyHandle: string
}

export const PRODUCTS: Record<string, Product> = {
  standard: {
    slug: 'standard',
    name: 'Funded Standard',
    tag: 'Più venduta',
    tagline: 'La targa che racconta il tuo primo traguardo.',
    desc: 'La targa classica in plexiglass acrilico 8mm. Formato 20×30 cm, incisione laser su misura, supporto nero opaco incluso.',
    longDesc:
      'Il punto di partenza — e già un oggetto premium. Plexiglass acrilico da 8mm, taglio netto, incisione laser di precisione. Viene con il supporto nero opaco e con la tua personalizzazione completa: prop firm, nome, importo del conto, messaggio.',
    price: 79,
    images: [imgStandard, imgStandard2],
    size: '20 × 30 cm',
    material: 'Plexiglass acrilico 8mm + supporto nero opaco',
    features: [
      'Incisione laser sub-millimetrica',
      'Supporto nero opaco incluso',
      'Personalizzazione completa',
      'Imballaggio protettivo',
      'Spedizione 5–7 giorni lavorativi',
    ],
    highlight: false,
    shopifyHandle: 'funded-standard',
  },
  premium: {
    slug: 'premium',
    name: 'Funded Premium',
    tag: 'Più popolare',
    tagline: "L'oggetto che si nota in ogni studio.",
    desc: 'Formato maxi 30×40 cm, plexiglass 10mm, supporto in acciaio spazzolato.',
    longDesc:
      'Per chi non vuole passare inosservato. Plexiglass 10mm — spesso, pesante, inequivocabilmente premium. Il supporto in acciaio spazzolato lo distingue appena entra nella stanza. Personalizzazione completa come sempre.',
    price: 119,
    images: [imgPremium, imgPremium2],
    size: '30 × 40 cm',
    material: 'Plexiglass acrilico 10mm + supporto acciaio spazzolato',
    features: [
      'Plexiglass 10mm (spessore premium)',
      'Supporto acciaio spazzolato',
      'Incisione laser di precisione',
      'Personalizzazione completa',
      'Imballaggio premium su misura',
      'Spedizione 5–7 giorni lavorativi',
    ],
    highlight: true,
    shopifyHandle: 'funded-premium',
  },
  elite: {
    slug: 'elite',
    name: 'Trophy Edition',
    tag: 'Elite',
    tagline: 'Per chi ha raggiunto traguardi straordinari.',
    desc: 'Formato trofeo multistrato, base premium in alluminio anodizzato.',
    longDesc:
      'Non è una targa. È un trofeo. Costruito con strati di plexiglass sovrapposti, base in alluminio anodizzato, finitura a specchio sul retro. Per milestone importanti — $200K, payout multipli, challenge superati a freddo.',
    price: 159,
    images: [imgElite, imgElite2],
    size: 'Trofeo 15 × 20 cm',
    material: 'Plexiglass multistrato + base alluminio anodizzato',
    features: [
      'Struttura trofeo multistrato',
      'Base alluminio anodizzato',
      'Finitura a specchio retro',
      'Incisione doppio lato',
      'Personalizzazione completa',
      'Imballaggio regalo premium',
      'Spedizione 5–7 giorni lavorativi',
    ],
    highlight: false,
    shopifyHandle: 'trophy-edition',
  },
}

export const PRODUCT_LIST = Object.values(PRODUCTS)

export const PROP_FIRMS = [
  'FTMO',
  'Funded Next',
  'The5ers',
  'E8 Funding',
  'TopStep',
  'Apex Trader Funding',
  'My Funded Futures',
  'Lux Trading',
  'Altra prop firm',
]
