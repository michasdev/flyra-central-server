import { get } from 'env-var'

export const ENVIRONMENT = {
  NODE_ENV: get('NODE_ENV').default('development').asString(),
  PORT: get('PORT').required().asInt(),
  DATABASE: {
    URL: get('DATABASE_URL').required().asString(),
    USER: get('POSTGRES_USER').required().asString(),
    NAME: get('POSTGRES_DB').required().asString(),
  },
  RABBITMQ: {
    URL: get('RABBITMQ_URL').required().asString(),
    USER: get('RABBITMQ_USER').required().asString(),
    PASSWORD: get('RABBITMQ_PASSWORD').required().asString(),
  },
  LOGS: {
    SENTRY_DNS: get('SENTRY_DNS').asString(),
    ENABLED: get('LOG_ENABLED').default('false').asBool().valueOf(),
  },
  REDIS: {
    HOST: get('REDIS_HOST').required().asString(),
    PORT: get('REDIS_PORT').required().asInt(),
  },
  EMAIL: {
    HOST: get('EMAIL_HOST').required().asString(),
    PORT: get('EMAIL_PORT').required().asInt(),
    USERNAME: get('EMAIL_USERNAME').required().asString(),
    PASSWORD: get('EMAIL_PASSWORD').required().asString(),
  },
  JWT: {
    SECRET: get('JWT_SECRET').required().asString(),
    EXPIRES_IN: get('JWT_EXPIRES_IN').default('1h').asString(),
  },
  WEB: {
    RESET_PASSWORD_URL: get('WEB_RESET_PASSWORD_URL').required().asString(),
  },
  TIMEOUT_OPERATION: get('TIMEOUT_OPERATION').default(1500000).asInt(),
}
