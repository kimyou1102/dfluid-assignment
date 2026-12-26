import react from '@vitejs/plugin-react'
import { loadEnv, type Plugin } from 'vite'
import { defineConfig } from 'vitest/config'
import { getBackgroundResponse } from './api/background'

export default defineConfig({
  plugins: [react(), serveBackgroundApi()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
  },
})

function serveBackgroundApi(): Plugin {
  return {
    name: 'serve-background-api',
    apply: 'serve',
    configureServer(server) {
      const { mode, envDir } = server.config
      const { UNSPLASH_ACCESS_KEY } = loadEnv(mode, envDir, 'UNSPLASH_ACCESS_KEY')

      server.middlewares.use(async (request, response, next) => {
        if (request.method !== 'GET' || request.url?.split('?')[0] !== '/api/background') {
          return next()
        }

        try {
          const result = await getBackgroundResponse(UNSPLASH_ACCESS_KEY)
          const body = await result.text()
          response.writeHead(result.status, Object.fromEntries(result.headers))
          response.end(body)
        } catch (error) {
          next(error)
        }
      })
    },
  }
}
