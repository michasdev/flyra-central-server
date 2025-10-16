import {
  ClassSerializerInterceptor,
  Controller,
  Inject,
  Patch,
  Param,
  HttpException,
  UseInterceptors,
} from '@nestjs/common'
import { CommandBus } from '@nestjs/cqrs'
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger'

import { BaseProjectAccept } from '@shared/domain/protocols/baseProjectAccept'
import { CurrentUser } from '@shared/infra/decorators/currentUser.decorator'

import { RejectAlertCommand } from '@drone/application/commands/reject-alert.command'
import { RejectAlertDTO } from '@drone/infra/controllers/alerts/reject-alert.dto'

@ApiTags('Alerts')
@Controller('alerts')
export class RejectAlertController {
  constructor(
    @Inject('COMMAND_BUS')
    private readonly commandBus: CommandBus,
  ) {}

  @UseInterceptors(ClassSerializerInterceptor)
  @Patch(':alertId/reject')
  @ApiOperation({
    summary: 'Rejeita um alerta',
    description:
      'Rejeita um alerta específico, alterando o status para rejeitado',
  })
  @ApiParam({
    name: 'alertId',
    type: String,
    description: 'ID único do alerta a ser rejeitado',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  public async rejectAlert(
    @Param() params: RejectAlertDTO,
    @CurrentUser() user: any,
  ) {
    try {
      const alert = await this.commandBus.execute(
        new RejectAlertCommand(params.alertId, user.sub),
      )
      return BaseProjectAccept.OK(alert)
    } catch (error: any) {
      return new HttpException(error.message, 500)
    }
  }
}
