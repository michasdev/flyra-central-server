import { Controller, Get, Inject, Param, Res } from '@nestjs/common'
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger'
import { Response } from 'express'
import * as fs from 'fs'
import * as path from 'path'

import { BaseProjectAccept } from '@shared/domain/protocols/baseProjectAccept'

import { FindAlertByIdQuery } from '@drone/application/queries/find-alert-by-id.query'
import { GetAlertImageDTO } from '@drone/infra/controllers/alerts/get-alert-image.dto'

@ApiTags('Alerts')
@Controller('alerts')
export class GetAlertImageController {
  constructor(
    @Inject('QUERY_BUS')
    private readonly queryBus: any,
  ) {}

  @Get(':id/image')
  @ApiOperation({
    summary: 'Retorna a imagem de um alerta',
    description: 'Retorna a imagem associada a um alerta específico',
  })
  @ApiParam({
    name: 'id',
    type: String,
    description: 'ID único do alerta',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  public async getAlertImage(
    @Param() params: GetAlertImageDTO,
    @Res() res: Response,
  ) {
    try {
      // Verificar se o alerta existe
      const alert = await this.queryBus.execute(
        new FindAlertByIdQuery(params.id),
      )

      if (!alert) {
        return res.status(404).json({
          message: 'Alerta não encontrado',
        })
      }

      // Construir caminho da imagem
      const imagePath = path.join(process.cwd(), 'images', `${params.id}.jpg`)

      // Verificar se a imagem existe
      if (!fs.existsSync(imagePath)) {
        return res.status(404).json({
          message: 'Imagem não encontrada para este alerta',
        })
      }

      // Retornar a imagem
      res.setHeader('Content-Type', 'image/jpeg')
      res.setHeader(
        'Content-Disposition',
        `inline; filename="${params.id}.jpg"`,
      )

      const imageStream = fs.createReadStream(imagePath)
      imageStream.pipe(res)
    } catch (error) {
      console.error('Erro ao buscar imagem:', error)
      return res.status(500).json({
        message: 'Erro interno do servidor',
      })
    }
  }

  @Get(':id/image-url')
  @ApiOperation({
    summary: 'Retorna a URL da imagem de um alerta',
    description: 'Retorna a URL para acessar a imagem de um alerta específico',
  })
  @ApiParam({
    name: 'id',
    type: String,
    description: 'ID único do alerta',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  public async getAlertImageUrl(@Param() params: GetAlertImageDTO) {
    try {
      // Verificar se o alerta existe
      const alert = await this.queryBus.execute(
        new FindAlertByIdQuery(params.id),
      )

      if (!alert) {
        throw new Error('Alerta não encontrado')
      }

      // Construir caminho da imagem
      const imagePath = path.join(process.cwd(), 'images', `${params.id}.jpg`)

      // Verificar se a imagem existe
      if (!fs.existsSync(imagePath)) {
        throw new Error('Imagem não encontrada para este alerta')
      }

      // Retornar a URL da imagem
      return BaseProjectAccept.OK({
        imageUrl: `/alerts/${params.id}/image`,
        alertId: params.id,
      })
    } catch (error: any) {
      throw new Error(error.message || 'Erro ao buscar URL da imagem')
    }
  }
}
