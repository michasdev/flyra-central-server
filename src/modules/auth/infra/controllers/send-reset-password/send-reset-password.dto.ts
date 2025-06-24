import { ApiProperty } from '@nestjs/swagger'
import { IsEmail, IsEnum } from 'class-validator'

import { SendResetPasswordUseCase } from '@auth/application/useCases/generation/send-reset-password-code.useCase'

export class SendResetPasswordDTO implements SendResetPasswordUseCase.Input {
  @IsEmail()
  @ApiProperty({
    description: 'Email of the user to send the login code',
    example: 'test@test.com',
    type: String,
    required: true,
  })
  public email!: string

  @IsEnum(['set', 'reset'])
  @ApiProperty({
    description:
      'Type of operation, "set" to set first password and validate account, "reset" to reset password',
    enum: ['set', 'reset'],
    enumName: 'OperationType',
    example: 'set',
  })
  public type!: 'set' | 'reset'
}
