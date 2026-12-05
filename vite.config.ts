import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import {
  fetchInstagramPosts,
  isInstagramConfigured,
} from './api/_lib/fetch-instagram.ts'

function instagramApiPlugin(env: Record<string, string>): Plugin {
  return {
    name: 'instagram-api-dev',
    configureServer(server) {
      server.middlewares.use('/api/instagram', async (req, res) => {
        if (req.method !== 'GET') {
          res.statusCode = 405
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'Method not allowed' }))
          return
        }

        process.env.INSTAGRAM_ACCESS_TOKEN =
          env.INSTAGRAM_ACCESS_TOKEN || process.env.INSTAGRAM_ACCESS_TOKEN
        process.env.INSTAGRAM_USER_ID =
          env.INSTAGRAM_USER_ID || process.env.INSTAGRAM_USER_ID

        if (!isInstagramConfigured()) {
          res.statusCode = 503
          res.setHeader('Content-Type', 'application/json')
          res.end(
            JSON.stringify({
              error: 'Instagram não configurado',
              hint: 'Crie um arquivo .env com INSTAGRAM_ACCESS_TOKEN.',
            }),
          )
          return
        }

        try {
          const requestUrl = new URL(req.url || '/', 'http://localhost')
          const limitParam = Number(requestUrl.searchParams.get('limit') || 3)
          const limit = Number.isFinite(limitParam)
            ? Math.min(Math.max(limitParam, 1), 9)
            : 3

          const posts = await fetchInstagramPosts(limit)
          res.statusCode = 200
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ posts }))
        } catch (error) {
          res.statusCode = 502
          res.setHeader('Content-Type', 'application/json')
          res.end(
            JSON.stringify({
              error:
                error instanceof Error
                  ? error.message
                  : 'Falha ao buscar posts do Instagram',
            }),
          )
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react(), tailwindcss(), instagramApiPlugin(env)],
  }
})
