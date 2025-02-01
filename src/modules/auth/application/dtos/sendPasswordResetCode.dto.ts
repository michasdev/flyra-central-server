import { IsEmail, IsNotEmpty, IsString } from 'class-validator'

export class SendPasswordResetCodeDTO {
  @IsString()
  @IsEmail()
  @IsNotEmpty()
  email: string
}
