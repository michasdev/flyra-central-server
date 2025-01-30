import { IsEmail, IsNotEmpty, IsString, Length, MinLength } from 'class-validator'

export class ValidateAccountCodeDTO {
  @IsString()
  @IsNotEmpty()
  @Length(6, 6)
  code: string

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  newPassword: string
}
