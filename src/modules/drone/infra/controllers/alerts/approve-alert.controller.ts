import {
  ClassSerializerInterceptor,
  Controller,
  HttpException,
  Inject,
  Patch,
  Param,
  UseInterceptors,
} from '@nestjs/common'
import { CommandBus } from '@nestjs/cqrs'
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger'

import { BaseProjectAccept } from '@shared/domain/protocols/baseProjectAccept'
import { CurrentUser } from '@shared/infra/decorators/currentUser.decorator'

import { ApproveAlertCommand } from '@drone/application/commands/approve-alert.command'
import { ApproveAlertDTO } from '@drone/infra/controllers/alerts/approve-alert.dto'

@ApiTags('Alerts')
@Controller('alerts')
export class ApproveAlertController {
  constructor(
    @Inject('COMMAND_BUS')
    private readonly commandBus: CommandBus,
  ) {}

  @UseInterceptors(ClassSerializerInterceptor)
  @Patch(':alertId/approve')
  @ApiOperation({
    summary: 'Aprova um alerta',
    description:
      'Aprova um alerta específico, alterando o status para aprovado',
  })
  @ApiParam({
    name: 'alertId',
    type: String,
    description: 'ID único do alerta a ser aprovado',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  public async approveAlert(
    @Param() params: ApproveAlertDTO,
    @CurrentUser() user: any,
  ) {
    try {
      const alert = await this.commandBus.execute(
        new ApproveAlertCommand(params.alertId, user.sub),
      )
      return BaseProjectAccept.OK(alert)
    } catch (error: any) {
      return new HttpException(
        error && error.message ? error.message : 'error approveAlert',
        500,
      )
    }
  }
}
