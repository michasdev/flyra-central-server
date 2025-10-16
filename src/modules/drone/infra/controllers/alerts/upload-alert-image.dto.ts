import { ApiProperty } from '@nestjs/swagger'
import { IsString, IsNotEmpty, IsDateString } from 'class-validator'

export class UploadAlertImageDTO {
  @ApiProperty({
    description: 'Imagem em formato base64',
    example: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD...',
  })
  @IsString()
  @IsNotEmpty()
  imageBase64!: string

  @ApiProperty({
    description: 'Tempo do alerta (ISO string)',
    example: '2024-01-15T10:30:00.000Z',
  })
  @IsDateString()
  @IsNotEmpty()
  time!: string
}
