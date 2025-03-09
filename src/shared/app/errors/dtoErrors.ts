import { ValidationError } from '@nestjs/common'
import { ApiResponseOptions } from '@nestjs/swagger'

import { BaseProjectError, ERROR_PROTOCOLS } from '@shared/domain/protocols/baseProjectErrors'

export class DTOErrors extends BaseProjectError {
  public constructor (validationErrors: ValidationError[] = []) {
    const messages = validationErrors
      .flatMap(error => Object.values(error.constraints || {}))

    super(
      ERROR_PROTOCOLS.BAD_REQUEST,
      messages,
      'Invalid input format'
    )
  }

  public static schemaDocumentation (): ApiResponseOptions {
    return {
      status: 400,
      description: ERROR_PROTOCOLS.BAD_REQUEST,
      schema: {
        example: {
          statusCode: 400,
          statusMessage: 'Invalid input format',
          message: [
            'page must be an integer number',
            'limit must be an integer number'
          ],
          data: null,
        },        
      }
    }
  }
}
