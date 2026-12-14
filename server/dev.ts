import { createApp } from '../api/app'
import { env } from '../api/lib/env'

const app = createApp()
// Some shells export an empty PORT: fall back to 3001 in that case.
const port = Number.parseInt(env.PORT, 10) || 3001

app.listen(port, '127.0.0.1', () => {
  console.log(`[api] http://127.0.0.1:${port}/api/health`)
})
