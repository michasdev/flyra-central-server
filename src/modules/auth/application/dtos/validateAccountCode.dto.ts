import { IsNotEmpty, IsString, Length } from 'class-validator'

export class ValidateAccountCodeDTO {
  @IsString()
  @IsNotEmpty()
  @Length(6, 6)
  code: string

  @IsString()
  @IsNotEmpty()
  @Length(6, 100)
  newPassword: string
}
