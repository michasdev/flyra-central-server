import {
  ClassSerializerInterceptor,
  Controller,
  Get,
  HttpException,
  Inject,
  Param,
  Query,
  UseInterceptors,
} from '@nestjs/common'
import { QueryBus } from '@nestjs/cqrs'
import { ApiOperation, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger'

import { BaseProjectAccept } from '@shared/domain/protocols/baseProjectAccept'

import { FindAlertByIdQuery } from '@drone/application/queries/find-alert-by-id.query'
import { ListAlertsQuery } from '@drone/application/queries/list-alerts.query'
import { GetAlertByIdDTO } from '@drone/infra/controllers/alerts/get-alert-by-id.dto'
import { ListAlertsDTO } from '@drone/infra/controllers/alerts/list-alerts.dto'

@ApiTags('Alerts')
@Controller('alerts')
export class AlertsController {
  constructor(
    @Inject('QUERY_BUS')
    private readonly queryBus: QueryBus,
  ) {}

  @UseInterceptors(ClassSerializerInterceptor)
  @Get()
  @ApiOperation({
    summary: 'Lista os últimos alertas',
    description:
      'Retorna uma lista dos alertas mais recentes com limite configurável',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Número máximo de alertas para retornar (máximo 100)',
    example: 10,
  })
  public async listAlerts(@Query() query: ListAlertsDTO) {
    const alerts = await this.queryBus.execute(new ListAlertsQuery(query.limit))
    return BaseProjectAccept.OK(alerts)
  }

  @UseInterceptors(ClassSerializerInterceptor)
  @Get(':id')
  @ApiOperation({
    summary: 'Busca um alerta específico por ID',
    description: 'Retorna os detalhes de um alerta específico',
  })
  @ApiParam({
    name: 'id',
    type: String,
    description: 'ID único do alerta',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  public async getAlertById(@Param() params: GetAlertByIdDTO) {
    const alert = await this.queryBus.execute(new FindAlertByIdQuery(params.id))

    if (!alert) {
      throw new HttpException('Alerta não encontrado', 404)
    }

    return BaseProjectAccept.OK(alert)
  }
}
