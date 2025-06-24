import { ApiProperty } from '@nestjs/swagger'
import { IsEmail, IsString, Length } from 'class-validator'

import { ValidateOTPLoginUseCase } from '@auth/application/useCases/validation/validate-otp-login.useCase'

export class ValidateOTPLoginDTO implements ValidateOTPLoginUseCase.Input {
  @IsEmail()
  @ApiProperty({
    description: 'Email of the user to verify the login code',
    example: 'test@test.com',
    type: String,
    required: true,
  })
  public email!: string

  @IsString()
  @Length(6, 6)
  @ApiProperty({
    description: 'Code to validate the user',
    example: '123456',
    type: String,
    required: true,
  })
  public code!: string
}
