import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from './constants'
import type { InstagramPost } from '../types/instagram'

/** Cards placeholder até o INSTAGRAM_ACCESS_TOKEN estar configurado. */
export const FAKE_INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'fake-1',
    caption:
      'Às vezes a gente só precisa de um espaço para falar sem pressa. A escuta também é cuidado.',
    mediaType: 'IMAGE',
    mediaUrl: '/assets/instagram-post.webp',
    permalink: INSTAGRAM_URL,
    timestamp: new Date().toISOString(),
    username: INSTAGRAM_HANDLE,
    commentsCount: 145,
  },
  {
    id: 'fake-2',
    caption:
      'Entender o que se repete na sua história é um passo importante no processo terapêutico.',
    mediaType: 'IMAGE',
    mediaUrl: '/assets/portrait.webp',
    permalink: INSTAGRAM_URL,
    timestamp: new Date().toISOString(),
    username: INSTAGRAM_HANDLE,
    commentsCount: 98,
  },
  {
    id: 'fake-3',
    caption:
      'Psicanálise: um convite a olhar com mais cuidado para o que você sente.',
    mediaType: 'IMAGE',
    mediaUrl: '/assets/hero.webp',
    permalink: INSTAGRAM_URL,
    timestamp: new Date().toISOString(),
    username: INSTAGRAM_HANDLE,
    commentsCount: 212,
  },
]
