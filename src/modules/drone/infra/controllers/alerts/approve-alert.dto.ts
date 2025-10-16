import { ApiProperty } from '@nestjs/swagger'
import { IsString, IsUUID } from 'class-validator'

export class ApproveAlertDTO {
  @IsUUID()
  @IsString()
  @ApiProperty({
    description: 'ID único do alerta a ser aprovado',
    example: '123e4567-e89b-12d3-a456-426614174000',
    type: String,
    required: true,
  })
  public alertId!: string
}
