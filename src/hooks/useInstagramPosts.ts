import { useEffect, useState } from 'react'
import type { InstagramPost } from '../types/instagram'

type InstagramState = {
  posts: InstagramPost[]
  loading: boolean
  error: string | null
}

export function useInstagramPosts(limit = 3): InstagramState {
  const [state, setState] = useState<InstagramState>({
    posts: [],
    loading: true,
    error: null,
  })

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      setState((current) => ({ ...current, loading: true, error: null }))

      try {
        const response = await fetch(`/api/instagram?limit=${limit}`, {
          signal: controller.signal,
        })
        const payload = (await response.json()) as {
          posts?: InstagramPost[]
          error?: string
        }

        if (!response.ok) {
          throw new Error(payload.error || 'Não foi possível carregar o Instagram')
        }

        const livePosts = payload.posts || []

        setState({
          posts: livePosts,
          loading: false,
          error: null,
        })
      } catch (error) {
        if (controller.signal.aborted) return

        // Sem token / API indisponível: UI usa cards fake
        setState({
          posts: [],
          loading: false,
          error:
            error instanceof Error
              ? error.message
              : 'Não foi possível carregar o Instagram',
        })
      }
    }

    void load()

    return () => controller.abort()
  }, [limit])

  return state
}
