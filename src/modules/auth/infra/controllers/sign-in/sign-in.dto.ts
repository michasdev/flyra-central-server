import { ApiProperty } from '@nestjs/swagger'
import { IsEmail, IsString } from 'class-validator'

export class SignInDTO {
  @IsEmail()
  @ApiProperty({
    description: 'Email of the user to be logged in',
    example: 'test@test.com',
    type: String,
    required: true,
  })
  public email!: string

  @IsString()
  @ApiProperty({
    description: 'Raw password of the user to be logged in',
    example: 'ZadXDd123@@@aids',
    type: String,
    required: true,
  })
  public password!: string
}
