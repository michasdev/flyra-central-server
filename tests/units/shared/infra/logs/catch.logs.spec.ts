import { ArgumentsHost, BadRequestException } from '@nestjs/common'
import { Test, TestingModule } from '@nestjs/testing'
import * as Sentry from '@sentry/node'
import { FastifyReply } from 'fastify'

import {
  BaseProjectError,
  ERROR_PROTOCOLS,
} from '@shared/domain/protocols/baseProjectErrors'
import { CaptureExceptionFilter } from '@shared/infra/logs/catch.logs'

jest.mock('@sentry/node')

class mockError extends BaseProjectError {
  public constructor() {
    super(ERROR_PROTOCOLS.BAD_REQUEST)
  }
}

describe('CaptureExceptionFilter', () => {
  let filter: CaptureExceptionFilter
  let mockResponse: Partial<FastifyReply>
  let mockArgumentsHost: Partial<ArgumentsHost>

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CaptureExceptionFilter,
        {
          provide: CaptureExceptionFilter,
          useFactory: () => new CaptureExceptionFilter(),
        },
      ],
    }).compile()
    filter = module.get<CaptureExceptionFilter>(CaptureExceptionFilter)
    mockResponse = {
      code: jest.fn().mockReturnThis(),
      send: jest.fn(),
      status: jest.fn().mockReturnThis(),
    }
    mockArgumentsHost = {
      switchToHttp: jest.fn().mockReturnValue({
        getResponse: () => mockResponse,
      }),
    }
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it('Should send the BaseProjectError response with the correct format', () => {
    filter.catch(new mockError(), mockArgumentsHost as ArgumentsHost)

    expect(mockResponse.status).toHaveBeenCalledWith(400)
    expect(mockResponse.send).toHaveBeenCalledWith({
      statusCode: 400,
      statusMessage: 'Bad request',
      message: 'An unexpected error occurred',
      data: null,
    })
  })

  it('Should capture generic errors with Sentry and return a 500 response', () => {
    const genericError = new BadRequestException()

    filter.catch(genericError, mockArgumentsHost as ArgumentsHost)

    expect(Sentry.captureException).toHaveBeenCalledWith(genericError)

    expect(mockResponse.send).toHaveBeenCalledWith({
      statusCode: 500,
      statusMessage: 'Internal server error',
      message: 'An unexpected error occurred',
      data: null,
    })
  })
})
