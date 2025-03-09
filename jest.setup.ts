import 'reflect-metadata'

jest.mock('@main/env/environment', () => ({
    ENVIRONMENT: { }
}))

global.console = {
    ...console,
    log: jest.fn(),
    debug: jest.fn(),
    info: jest.fn(),
    warn: jest.fn()
};