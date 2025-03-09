import { INestApplication } from '@nestjs/common'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'

export const SwaggerConfig = (app: INestApplication): void => {
  const config = new DocumentBuilder()
    .setTitle('Flyra Swagger UI Documentation')
    .setDescription('Flyra API Documentation')
    .addTag('flyra')
    .build()

  const document = SwaggerModule.createDocument(app, config)
  void SwaggerModule.setup('flyra/docs', app, document)
}
