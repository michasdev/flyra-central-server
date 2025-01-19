module.exports = {
  collectCoverage: false, // Qualquer teste gera um coverage
  testTimeout: 100000,
  //   collectCoverageFrom: [
  //     '<rootDir>/src/**/*.ts',
  //     '!<rootDir>/src/**/index.ts',
  //     '!<rootDir>/src/**/*.contract.ts',
  //     '!<rootDir>/src/**/*.contracts.ts',
  //     '!<rootDir>/src/**/*.interface.ts',
  //     '!<rootDir>/src/**/*.decorator.ts',
  //     '!<rootDir>/src/**/*.feature.ts',
  //     '!<rootDir>/src/**/*.DTO.ts',
  //     '!<rootDir>/src/**/*.module.ts',
  //     '!<rootDir>/src/**/*.model.ts',
  //     '!<rootDir>/tests/@modules/mocks/*.ts',
  //     '!<rootDir>/src/@code-gen/*',
  //     '!<rootDir>/src/@config/*',
  //     '!<rootDir>/src/@types/*',
  //     '!<rootDir>/src/docs/*',
  //     '!<rootDir>/src/main.ts'
  //   ], // Definir a partir de qual pasta gerar os testes
  collectCoverageFrom: [
    "**/*.(t|j)s"
  ],
  coverageDirectory: 'coverage', // Gerar pasta separada de coverages
  coverageProvider: 'babel',
  maxWorkers: 1,
  clearMocks: true,
  moduleNameMapper: {
    '@/(.*)': '<rootDir>/src/$1',
    '@@/(.*)': '<rootDir>/$1',
    '@shared/(.*)': '<rootDir>/src/shared/$1',
    '@domain/(.*)': '<rootDir>/src/domain/$1',
    '@core/(.*)': '<rootDir>/src/core/$1',
    '@infra/(.*)': '<rootDir>/src/infra/$1',
    '@test/(.*)': '<rootDir>/src/test/$1'
  },
  testMatch: ['**/**.spec.ts'],
  modulePaths: ['<rootDir>', '/home/some/other/path'],
  transform: {
    '\\.ts$': 'ts-jest'
  },
  // coverageReporters: ['json', 'html'],
  moduleDirectories: ['node_modules', 'dirname'],
  coverageReporters: ['json', 'html'],
  setupFiles: ['<rootDir>/jest.setup.ts'],
  rootDir: './',
}