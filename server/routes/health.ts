import { Router } from 'express'
import { isDbConfigured } from '../lib/db.js'
import { mailChannel } from '../lib/env.js'

export const healthRouter = Router()

healthRouter.get('/', (_req, res) => {
  res.status(200).json({
    ok: true,
    service: 'dar-zitoun-api',
    database: isDbConfigured() ? 'configured' : 'missing',
    mail: mailChannel,
    timestamp: new Date().toISOString(),
  })
})
