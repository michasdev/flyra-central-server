import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { IsOptional, IsPositive, Max } from 'class-validator'

export class ListAlertsDTO {
  @IsOptional()
  @Type(() => Number)
  @IsPositive()
  @Max(100)
  @ApiProperty({
    description: 'Número máximo de alertas para retornar',
    example: 10,
    type: Number,
    required: false,
    minimum: 1,
    maximum: 100,
  })
  public limit?: number = 10
}
