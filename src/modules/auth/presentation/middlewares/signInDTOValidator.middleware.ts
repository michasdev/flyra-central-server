import { BadRequestException, NestMiddleware } from '@nestjs/common'
import { NextFunction, Request, Response } from 'express'
import { SignInDTO } from '@auth/application/dtos/signIn.dto'
import { validate } from 'class-validator'
import { mapperClassValidationError } from '@shared/utils/mappers'

export class SignInDTOValidateMiddleware implements NestMiddleware {
  async use(req: Request, res: Response, next: NextFunction) {
    const body = req.body
    const signInDTO = new SignInDTO()
    signInDTO.email = body.email
    signInDTO.password = body.password

    const validations = await validate(signInDTO)

    if (validations.length > 0) {
      throw new BadRequestException({
        message: 'Invalid Values',
        errors: mapperClassValidationError(validations)
      })
    }
    next()
  }
}
