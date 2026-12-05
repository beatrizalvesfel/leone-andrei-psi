import type { VercelRequest, VercelResponse } from '@vercel/node'
import { fetchInstagramPosts, isInstagramConfigured } from './_lib/fetch-instagram'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  if (!isInstagramConfigured()) {
    return res.status(503).json({
      error: 'Instagram não configurado',
      hint: 'Defina INSTAGRAM_ACCESS_TOKEN (e opcionalmente INSTAGRAM_USER_ID) nas variáveis de ambiente.',
    })
  }

  try {
    const limitParam = Number(req.query.limit ?? 3)
    const limit = Number.isFinite(limitParam)
      ? Math.min(Math.max(limitParam, 1), 9)
      : 3

    const posts = await fetchInstagramPosts(limit)

    res.setHeader(
      'Cache-Control',
      's-maxage=1800, stale-while-revalidate=86400',
    )
    return res.status(200).json({ posts })
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Falha ao buscar posts do Instagram'

    return res.status(502).json({ error: message })
  }
}
