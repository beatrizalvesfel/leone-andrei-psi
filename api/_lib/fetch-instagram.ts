export type InstagramPost = {
  id: string
  caption: string
  mediaType: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM'
  mediaUrl: string
  permalink: string
  timestamp: string
  username: string
  commentsCount?: number
}

type GraphMedia = {
  id: string
  caption?: string
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM'
  media_url?: string
  thumbnail_url?: string
  permalink: string
  timestamp: string
  username?: string
  comments_count?: number
}

type GraphResponse = {
  data?: GraphMedia[]
  error?: { message: string }
}

function getAccessToken() {
  return process.env.INSTAGRAM_ACCESS_TOKEN?.trim() || ''
}

function getUserId() {
  return process.env.INSTAGRAM_USER_ID?.trim() || 'me'
}

export function isInstagramConfigured() {
  return Boolean(getAccessToken())
}

function mapMedia(item: GraphMedia): InstagramPost | null {
  const mediaUrl =
    item.media_type === 'VIDEO'
      ? item.thumbnail_url || item.media_url
      : item.media_url || item.thumbnail_url

  if (!mediaUrl) return null

  const post: InstagramPost = {
    id: item.id,
    caption: item.caption || '',
    mediaType: item.media_type,
    mediaUrl,
    permalink: item.permalink,
    timestamp: item.timestamp,
    username: item.username || 'leoneandrei.psi',
  }

  if (typeof item.comments_count === 'number') {
    post.commentsCount = item.comments_count
  }

  return post
}

export async function fetchInstagramPosts(limit = 3): Promise<InstagramPost[]> {
  const accessToken = getAccessToken()

  if (!accessToken) {
    throw new Error(
      'INSTAGRAM_ACCESS_TOKEN não configurado. Defina a variável de ambiente na Vercel.',
    )
  }

  const fields = [
    'id',
    'caption',
    'media_type',
    'media_url',
    'thumbnail_url',
    'permalink',
    'timestamp',
    'username',
    'comments_count',
  ].join(',')

  const userId = getUserId()
  const url = new URL(`https://graph.instagram.com/v21.0/${userId}/media`)
  url.searchParams.set('fields', fields)
  url.searchParams.set('limit', String(limit))
  url.searchParams.set('access_token', accessToken)

  const response = await fetch(url)
  const payload = (await response.json()) as GraphResponse

  if (!response.ok || payload.error) {
    throw new Error(payload.error?.message || `Instagram API error (${response.status})`)
  }

  return (payload.data || [])
    .map(mapMedia)
    .filter((post): post is InstagramPost => post !== null)
}
