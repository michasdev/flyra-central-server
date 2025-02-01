import { get } from 'env-var'

export const ENVIRONMENT = {
  NODE_ENV: get('ENVIRONMENT').default('development').asString(),
  PORT: get('PORT').default(3000).asPortNumber(),
  DATA_BASE: {
    URL: get('DATABASE_URL').required().asString(),
    USER: get('POSTGRES_USER').required().asString(),
    DB: get('POSTGRES_DB').required().asString()
  },
  JWT: {
    SECRET: get('JWT_SECRET').required().asString(),
    EXPIRES_IN: get('JWT_EXPIRES_IN').required().asString()
  },
  EMAIL: {
    HOST: get('EMAIL_HOST').required().asString(),
    USERNAME: get('EMAIL_USERNAME').required().asEmailString(),
    PASSWORD: get('EMAIL_PASSWORD').required().asString(),
    PORT: get('EMAIL_PORT').required().asPortNumber()
  },
  REDIS: {
    HOST: get('REDIS_HOST').required().asString(),
    PORT: get('REDIS_PORT').required().asPortNumber()
  },
  WEBSITE: {
    RESET_PASSWORD_URL: get('WEBSITE_PASSWORD_RESET_URL').required().asUrlString(),
  }
}
