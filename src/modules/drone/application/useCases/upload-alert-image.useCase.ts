import { Inject } from '@nestjs/common'
import { QueryBus } from '@nestjs/cqrs'
import * as fs from 'fs'
import * as path from 'path'

import { UseCaseContract } from '@shared/domain/contracts'
import { left, right } from '@shared/domain/core'

import { FindAlertByTimeQuery } from '@drone/application/queries/find-alert-by-time.query'

type Errors = 'AlertNotFound' | 'InvalidImageFormat' | 'FileSystemError'

export class UploadAlertImageUseCase
  implements
    UseCaseContract<
      UploadAlertImageUseCase.Input,
      UploadAlertImageUseCase.Output,
      Errors
    >
{
  constructor(
    @Inject('QUERY_BUS')
    private readonly queryBus: QueryBus<FindAlertByTimeQuery>,
  ) {}

  async resolve({
    imageBase64,
    time,
  }: UploadAlertImageUseCase.Input): UseCaseContract.toResult<
    UploadAlertImageUseCase.Output,
    Errors
  > {
    try {
      // Buscar o alerta pelo tempo
      const alert = await this.queryBus.execute(new FindAlertByTimeQuery(time))

      if (!alert) {
        return left('AlertNotFound')
      }

      // Validar formato da imagem base64
      if (
        !imageBase64.startsWith('data:image/') &&
        !imageBase64.match(/^[A-Za-z0-9+/]+=*$/)
      ) {
        return left('InvalidImageFormat')
      }

      // Remover prefixo data:image/jpeg;base64, se existir
      const base64Data = imageBase64.replace(/^data:image\/[a-z]+;base64,/, '')

      // Converter base64 para buffer
      const imageBuffer = Buffer.from(base64Data, 'base64')

      // Criar diretório images se não existir
      const imagesDir = path.join(process.cwd(), 'images')
      if (!fs.existsSync(imagesDir)) {
        fs.mkdirSync(imagesDir, { recursive: true })
      }

      // Salvar arquivo com nome sendo o ID do alerta
      const imagePath = path.join(imagesDir, `${alert.id}.jpg`)
      fs.writeFileSync(imagePath, imageBuffer)

      return right({
        success: true,
        message: 'Imagem salva com sucesso',
        alertId: alert.id,
        imagePath: `/images/${alert.id}.jpg`,
      })
    } catch (error) {
      console.error('Erro ao salvar imagem:', error)
      return left('FileSystemError')
    }
  }
}

export namespace UploadAlertImageUseCase {
  export const PROVIDER = Symbol('UploadAlertImageUseCase')

  export type Input = {
    imageBase64: string
    time: Date
  }

  export type Output = {
    success: boolean
    message: string
    alertId: string
    imagePath: string
  }
}
