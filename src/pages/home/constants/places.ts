import pisaPhoto480 from '../../../../assets/optimized/card-pisa-480.webp'
import pisaPhoto900 from '../../../../assets/optimized/card-pisa-900.webp'
import sagradaFamiliaPhoto480 from '../../../../assets/optimized/card-sagrada-familia-480.webp'
import sagradaFamiliaPhoto900 from '../../../../assets/optimized/card-sagrada-familia-900.webp'
import fallingwaterPhoto480 from '../../../../assets/optimized/card-fallingwater-480.webp'
import fallingwaterPhoto900 from '../../../../assets/optimized/card-fallingwater-900.webp'
import saintBasilsPhoto480 from '../../../../assets/optimized/card-saint-basils-480.webp'
import saintBasilsPhoto900 from '../../../../assets/optimized/card-saint-basils-900.webp'
import type { Place } from '../types/place'

export const PLACES_SECTION_TITLE = 'Duis tincidunt ut ligula vitae mollis.'

export const PLACES: readonly Place[] = [
  {
    id: 'pisa',
    title: 'Italy, Pisa',
    year: 1173,
    continent: 'europe',
    description: 'The Leaning Tower of Pisa, or simply the Tower of Pisa (torre di Pisa), is the campanile, or freestanding bell tower, of Pisa Cathedral. It is known for its nearly four-degree lean, the result of an unstable foundation.',
    imageSrc: pisaPhoto900,
    imageSrcSet: `${pisaPhoto480} 480w, ${pisaPhoto900} 900w`,
    imageAlt: 'The Leaning Tower of Pisa',
  },
  {
    id: 'sagrada-familia',
    title: 'Spain, Sagrada Família',
    year: 1882,
    continent: 'europe',
    description: 'The Basílica i Temple Expiatori de la Sagrada Família, otherwise known as Sagrada Família, is a church under construction in the Eixample district of Barcelona, Catalonia, Spain. It is the largest unfinished Roman Catholic church.',
    imageSrc: sagradaFamiliaPhoto900,
    imageSrcSet: `${sagradaFamiliaPhoto480} 480w, ${sagradaFamiliaPhoto900} 900w`,
    imageAlt: 'The Sagrada Familia in Barcelona',
  },
  {
    id: 'fallingwater',
    title: 'US, Fallingwater',
    year: 1935,
    continent: 'america',
    description: 'Fallingwater is a house designed by the architect Frank Lloyd Wright in 1935. Situated in the Mill Run section of Stewart township, in the Laurel Highlands of southwest Pennsylvania, it was built partly over a waterfall on the Bear Run stream.',
    imageSrc: fallingwaterPhoto900,
    imageSrcSet: `${fallingwaterPhoto480} 480w, ${fallingwaterPhoto900} 900w`,
    imageAlt: 'Fallingwater above a waterfall',
  },
  {
    id: 'saint-basils',
    title: "Russia, Saint Basil’s Cathedral",
    year: 1561,
    continent: 'europe',
    description: 'Saint Basil’s Cathedral stands in Red Square in Moscow. The cathedral is known for its colorful onion-shaped domes and distinctive arrangement of chapels around a central church.',
    imageSrc: saintBasilsPhoto900,
    imageSrcSet: `${saintBasilsPhoto480} 480w, ${saintBasilsPhoto900} 900w`,
    imageAlt: 'The colorful domes of Saint Basil’s Cathedral',
  },
]
