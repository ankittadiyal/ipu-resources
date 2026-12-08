import 'dotenv/config'
import cors from 'cors'
import express from 'express'

const app = express()
const port = Number(process.env.PORT ?? 3001)
const allowedOrigin = process.env.CORS_ORIGIN || 'http://localhost:5173'

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535.')
}

app.use(cors({ origin: allowedOrigin }))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok' })
})

app.listen(port, () => {
  console.log(`API server listening on http://localhost:${port}`)
})
