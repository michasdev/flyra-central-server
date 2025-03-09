import { get } from 'env-var'

export const ENVIRONMENT = {
  NODE_ENV: get('NODE_ENV').default('development').asString(),
  PORT: get('PORT').required().asInt(),
  DATABASE: {
    URL: get('DATABASE_URL').required().asString(),
    USER: get('POSTGRES_USER').required().asString(),
    NAME: get('POSTGRES_DB').required().asString(),
  },
  LOGS: {
    SENTRY_DNS: get('SENTRY_DNS').asString(),
    ENABLED: get('LOG_ENABLED').default('false').asBool().valueOf(),
  },
  TIMEOUT_OPERATION: get('TIMEOUT_OPERATION').default(1500000).asInt(),
}
