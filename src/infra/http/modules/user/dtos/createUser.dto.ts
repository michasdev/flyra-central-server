import {
  IsEmail,
  IsString,
  IsNotEmpty,
  IsUUID,
  IsEnum,
  MinLength
} from 'class-validator'
import { Role } from '@/shared/constants/enums/rolesEnum';

export class CreateUserDTO {
  @IsString()
  @IsNotEmpty()
  name: string

  @IsEmail()
  @IsNotEmpty()
  email: string

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  password: string

  @IsUUID()
  @IsNotEmpty()
  organizationId: string

  @IsEnum(Role)
  @IsNotEmpty()
  role: Role
}
