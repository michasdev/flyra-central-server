import type { Config } from 'jest'

const config: Config = {
  collectCoverage: false, // Qualquer teste gera um coverage
  testTimeout: 100000,
  collectCoverageFrom: [
    '<rootDir>/src/**/controllers/**/*.ts',
    '<rootDir>/src/**/services/**/*.ts',
    '!<rootDir>/src/**/index.ts',
    '!<rootDir>/src/**/mocks/**/*.ts',
    '!<rootDir>/src/**/contracts/**/*.ts',
    '!<rootDir>/src/**/interfaces/**/*.ts',
    '!<rootDir>/src/**/decorators/**/*.ts',
    '!<rootDir>/src/**/features/**/*.ts',
    '!<rootDir>/src/**/DTOs/**/*.ts',
    '!<rootDir>/src/**/modules/**/*.ts',
    '!<rootDir>/src/**/models/**/*.ts',
    '!<rootDir>/src/@config/*',
    '!<rootDir>/src/@types/*',
    '!<rootDir>/src/docs/*',
    '!<rootDir>/src/main.ts',
  ],
  coverageDirectory: 'coverage-integrations',
  testEnvironment: 'node',
  maxWorkers: 1,
  clearMocks: true,
  moduleNameMapper: {
    '@tests/(.+)': '<rootDir>/tests/$1',
    '@main/(.*)': '<rootDir>/src/main/$1',
    '@shared/(.*)': '<rootDir>/src/shared/$1',
    '@auth/(.*)': '<rootDir>/src/modules/auth/$1',
    '@user/(.*)': '<rootDir>/src/modules/user/$1',
    '@mailer/(.*)': '<rootDir>/src/modules/mailer/$1',
    '@drone/(.*)': '<rootDir>/src/modules/drone/$1',
  },
  testRegex: ['.+\\.test\\.ts$'],
  modulePaths: ['<rootDir>', '/home/some/other/path'],
  roots: ['<rootDir>/src', '<rootDir>/tests/integration'],
  transform: {
    '\\.ts$': 'ts-jest',
  },
  // coverageReporters: ['json', 'html'],
  moduleDirectories: ['node_modules', 'dirname'],
  coverageReporters: ['json', 'html'],
}

export default config
