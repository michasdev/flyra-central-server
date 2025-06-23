import type { Config } from 'jest'

const config: Config = {
  collectCoverage: false,
  moduleNameMapper: {
    '@tests/(.+)': '<rootDir>/tests/$1',
    '@main/(.*)': '<rootDir>/src/main/$1',
    '@shared/(.*)': '<rootDir>/src/shared/$1',
    '@auth/(.*)': '<rootDir>/src/modules/auth/$1',
    '@drone/(.*)': '<rootDir>/src/modules/drone/$1',
    '@user/(.*)': '<rootDir>/src/modules/user/$1',
    '@mailer/(.*)': '<rootDir>/src/modules/mailer/$1',
  },
  testTimeout: 100000,
  collectCoverageFrom: [
    '<rootDir>/src/**/*.ts',
    '!<rootDir>/src/healthCheck/**',
    '!<rootDir>/src/@types/*',
    '!<rootDir>/src/**/docs/*',
    '!<rootDir>/src/**/*.md',
    '!<rootDir>/src/**/index.ts',
    '!<rootDir>/src/**/*.contract.ts',
    '!<rootDir>/src/**/*.contracts.ts',
    '!<rootDir>/src/**/*.interface.ts',
    '!<rootDir>/src/**/*.decorator.ts',
    '!<rootDir>/src/**/*.feature.ts',
    '!<rootDir>/src/**/*.module.ts',
    '!<rootDir>/src/**/*.model.ts',
    '!<rootDir>/src/main/**/*',
  ],
  coverageDirectory: 'coverage-report-units',
  testEnvironment: 'node',
  coverageProvider: 'babel',
  maxWorkers: 1,
  clearMocks: true,
  transform: {
    '.+\\.ts$': 'ts-jest',
  },
  testMatch: ['**/**.spec.ts'],
  transformIgnorePatterns: ['node_modules/(?!axios)'],
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  modulePaths: ['<rootDir>', '/home/some/other/path'],
  coverageReporters: ['json', 'html'],
  roots: ['<rootDir>/src', '<rootDir>/tests/units'],
  moduleDirectories: ['node_modules', 'dirname'],
}

export default config
