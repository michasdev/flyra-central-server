import { init } from '@sentry/nestjs'
import { nodeProfilingIntegration } from '@sentry/profiling-node'

import { ENVIRONMENT } from '@main/env/environment'

export const Logs = (): void => {
  return void init({
    dsn: ENVIRONMENT.LOGS.SENTRY_DNS,
    enabled: ENVIRONMENT.LOGS.ENABLED,
    integrations: [
      nodeProfilingIntegration()
    ],
    tracesSampleRate: 1.0,
    profilesSampleRate: 1.0
  })
}
