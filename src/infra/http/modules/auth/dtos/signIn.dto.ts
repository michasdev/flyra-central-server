import { IsEmail, IsNotEmpty, IsString, IsUUID, MinLength } from 'class-validator'

export class SignInDTO {
  @IsString()
  @IsEmail()
  @IsNotEmpty()
  email: string

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  password: string

//   @IsUUID()
//   @IsNotEmpty()
//   organizationId: string
}
