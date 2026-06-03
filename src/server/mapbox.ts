import { createServerFn } from '@tanstack/react-start'

export const getMapboxAccessToken = createServerFn({ method: 'GET' }).handler(
  async () => {
    const accessToken =
      process.env.MAPBOX_ACCESS_TOKEN ?? process.env.VITE_MAPBOX_KEY

    if (!accessToken) {
      throw new Error(
        'MAPBOX_ACCESS_TOKEN is not set. Add it to your .env file (server-only, no VITE_ prefix).',
      )
    }

    return { accessToken }
  },
)
