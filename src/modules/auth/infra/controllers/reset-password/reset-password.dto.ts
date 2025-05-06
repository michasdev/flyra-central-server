import { ApiProperty } from '@nestjs/swagger'
import { IsString } from 'class-validator'

import { ResetPasswordUseCase } from '@auth/application/useCases/validation/reset-password.useCase'

export class ResetPasswordDTO implements ResetPasswordUseCase.Input {
  @IsString()
  @ApiProperty({
    description: 'The generated code to reset the password',
    example: 'cm94bdcmm0000yfjs0tc0i2ip',
    type: String,
    required: true,
  })
  public code!: string

  @IsString()
  @ApiProperty({
    description: 'The new password to be set',
    example: 'ZadXDd123@@@aids',
    type: String,
    required: true,
  })
  public password!: string
}
