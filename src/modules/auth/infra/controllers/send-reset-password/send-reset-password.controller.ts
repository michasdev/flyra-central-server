import { Body, Controller, Inject, Post } from '@nestjs/common'
import { ApiOperation } from '@nestjs/swagger'

import { UseCaseContract } from '@shared/domain/contracts'
import { BaseProjectAccept } from '@shared/domain/protocols/baseProjectAccept'
import { Public } from '@shared/infra/decorators/is-public.decorator'

import { SendResetPasswordUseCase } from '@auth/application/useCases/generation/send-reset-password-code.useCase'
import { SendResetPasswordDTO } from '@auth/infra/controllers/send-reset-password/send-reset-password.dto'

@Controller('auth/send-reset-password')
export class SendResetPasswordController {
  constructor(
    @Inject(SendResetPasswordUseCase.PROVIDER)
    private readonly useCase: UseCaseContract<
      SendResetPasswordUseCase.Input,
      SendResetPasswordUseCase.Output
    >,
  ) {}

  @Post()
  @ApiOperation({
    summary:
      'Send a login code to the user via the provided contact information',
    tags: ['Auth'],
  })
  @Public()
  public async execute(@Body() dto: SendResetPasswordDTO) {
    const executeCase = await this.useCase.resolve(dto)

    if (executeCase.isLeft()) throw executeCase.value

    return BaseProjectAccept.OK<SendResetPasswordUseCase.Output>(
      executeCase.value,
    )
  }
}
