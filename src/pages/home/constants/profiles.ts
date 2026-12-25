import profileOnePhoto from '../../../../assets/profile-1.png'
import profileTwoPhoto from '../../../../assets/profile-2.png'
import profileThreePhoto from '../../../../assets/profile-3.png'
import type { Profile } from '../types/profile'

export const PROFILE_SECTION_TITLE = 'Snap photos and share like\nnever before'

export const PROFILES: readonly Profile[] = [
  {
    id: 'profile-1',
    title: 'Sed ut perspiciatis',
    description: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem.',
    imageSrc: profileOnePhoto,
    imageAlt: '',
    learnMoreHref: '/',
  },
  {
    id: 'profile-2',
    title: 'Lorem ipsum dolor',
    description: 'Amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis.',
    imageSrc: profileTwoPhoto,
    imageAlt: '',
    learnMoreHref: '/',
  },
  {
    id: 'profile-3',
    title: 'Nemo enim ipsam',
    description: 'Consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor.',
    imageSrc: profileThreePhoto,
    imageAlt: '',
    learnMoreHref: '/',
  },
]
