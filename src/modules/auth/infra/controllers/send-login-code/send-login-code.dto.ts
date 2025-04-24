import { ApiProperty } from '@nestjs/swagger'
import { IsEmail } from 'class-validator'

import { SendLoginCodeUseCase } from '@auth/application/useCases/generation/send-login-code.useCase'

export class SendLoginCodeDTO implements SendLoginCodeUseCase.Input {
  @IsEmail()
  @ApiProperty({
    description: 'Email of the user to send the login code',
    example: 'test@test.com',
    type: String,
    required: true,
  })
  public email!: string
}
