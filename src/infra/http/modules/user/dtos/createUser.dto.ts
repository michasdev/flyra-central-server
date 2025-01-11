import { $Enums } from '@prisma/client'
import {
  IsEmail,
  IsOptional,
  IsString,
  IsNotEmpty,
  IsUUID,
  IsEnum
} from 'class-validator'

export class CreateUserDTO {
  @IsString()
  @IsNotEmpty()
  name: string

  @IsEmail()
  @IsNotEmpty()
  email: string

  @IsString()
  @IsNotEmpty()
  password: string

  @IsUUID()
  @IsNotEmpty()
  organizationId: string

  @IsEnum($Enums.UserRole)
  @IsOptional()
  role?: $Enums.UserRole
}
