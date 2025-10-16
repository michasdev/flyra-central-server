import { Body, Controller, Inject, Post } from '@nestjs/common'
import { ApiOperation, ApiTags } from '@nestjs/swagger'

import { UseCaseContract } from '@shared/domain/contracts'
import { BaseProjectAccept } from '@shared/domain/protocols/baseProjectAccept'

import { UploadAlertImageUseCase } from '@drone/application/useCases/upload-alert-image.useCase'
import { UploadAlertImageDTO } from '@drone/infra/controllers/alerts/upload-alert-image.dto'

@ApiTags('Alerts')
@Controller('alerts/upload-image')
export class UploadAlertImageController {
  constructor(
    @Inject(UploadAlertImageUseCase.PROVIDER)
    private readonly useCase: UseCaseContract<
      UploadAlertImageUseCase.Input,
      UploadAlertImageUseCase.Output
    >,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Upload de imagem para um alerta',
    description:
      'Faz upload de uma imagem base64 para um alerta específico baseado no tempo',
  })
  public async execute(@Body() dto: UploadAlertImageDTO) {
    const executeCase = await this.useCase.resolve({
      imageBase64: dto.imageBase64,
      time: new Date(dto.time),
    })

    if (executeCase.isLeft()) {
      const error = executeCase.value
      if (error.name === 'AlertNotFound') {
        throw new Error('Alerta não encontrado para o tempo especificado')
      }
      if (error.name === 'InvalidImageFormat') {
        throw new Error('Formato de imagem inválido')
      }
      if (error.name === 'FileSystemError') {
        throw new Error('Erro ao salvar imagem no sistema de arquivos')
      }
      throw executeCase.value
    }

    return BaseProjectAccept.OK<UploadAlertImageUseCase.Output>(
      executeCase.value,
    )
  }
}
