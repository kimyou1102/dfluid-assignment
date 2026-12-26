import pisaPhoto from '../../../../assets/card-pisa.png'
import sagradaFamiliaPhoto from '../../../../assets/card-sagrada-familia.png'
import fallingwaterPhoto from '../../../../assets/card-fallingwater.png'
import saintBasilsPhoto from '../../../../assets/card-saint-basils.png'
import type { Place } from '../types/place'

export const PLACES_SECTION_TITLE = 'Duis tincidunt ut ligula vitae mollis.'

export const PLACES: readonly Place[] = [
  {
    id: 'pisa',
    title: 'Italy, Pisa',
    year: 1173,
    continent: 'europe',
    description: 'The Leaning Tower of Pisa, or simply the Tower of Pisa (torre di Pisa), is the campanile, or freestanding bell tower, of Pisa Cathedral. It is known for its nearly four-degree lean, the result of an unstable foundation.',
    imageSrc: pisaPhoto,
    imageAlt: 'The Leaning Tower of Pisa',
  },
  {
    id: 'sagrada-familia',
    title: 'Spain, Sagrada Família',
    year: 1882,
    continent: 'europe',
    description: 'The Basílica i Temple Expiatori de la Sagrada Família, otherwise known as Sagrada Família, is a church under construction in the Eixample district of Barcelona, Catalonia, Spain. It is the largest unfinished Roman Catholic church.',
    imageSrc: sagradaFamiliaPhoto,
    imageAlt: 'The Sagrada Familia in Barcelona',
  },
  {
    id: 'fallingwater',
    title: 'US, Fallingwater',
    year: 1935,
    continent: 'america',
    description: 'Fallingwater is a house designed by the architect Frank Lloyd Wright in 1935. Situated in the Mill Run section of Stewart township, in the Laurel Highlands of southwest Pennsylvania, it was built partly over a waterfall on the Bear Run stream.',
    imageSrc: fallingwaterPhoto,
    imageAlt: 'Fallingwater above a waterfall',
  },
  {
    id: 'saint-basils',
    title: "Russia, Saint Basil’s Cathedral",
    year: 1561,
    continent: 'europe',
    description: 'Saint Basil’s Cathedral stands in Red Square in Moscow. The cathedral is known for its colorful onion-shaped domes and distinctive arrangement of chapels around a central church.',
    imageSrc: saintBasilsPhoto,
    imageAlt: 'The colorful domes of Saint Basil’s Cathedral',
  },
]
