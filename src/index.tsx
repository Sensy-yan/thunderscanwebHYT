import { Hono } from 'hono'

const app = new Hono()

// Redirect favicon.ico to SVG favicon
app.get('/favicon.ico', (c) => c.redirect('/static/favicon.svg', 301))

// Default route — redirect to Derek deal memos
app.get('/', (c) => {
  return c.redirect('/derek/dealmemo-sagacity', 302)
})

export default app
