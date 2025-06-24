import { Body, Controller, Inject, Post } from '@nestjs/common'
import { ApiOperation } from '@nestjs/swagger'

import { UseCaseContract } from '@shared/domain/contracts'
import { BaseProjectAccept } from '@shared/domain/protocols/baseProjectAccept'
import { Public } from '@shared/infra/decorators/is-public.decorator'

import { SendLoginCodeUseCase } from '@auth/application/useCases/generation/send-login-code.useCase'
import { SendLoginCodeDTO } from '@auth/infra/controllers/send-login-code/send-login-code.dto'

@Controller('auth/send-login-code')
export class SendLoginCodeController {
  constructor(
    @Inject(SendLoginCodeUseCase.PROVIDER)
    private readonly useCase: UseCaseContract<
      SendLoginCodeUseCase.Input,
      SendLoginCodeUseCase.Output
    >,
  ) {}

  @Post()
  @ApiOperation({
    summary:
      'Send a login code to the user via the provided contact information',
  })
  @Public()
  public async execute(@Body() dto: SendLoginCodeDTO) {
    const executeCase = await this.useCase.resolve(dto)

    if (executeCase.isLeft()) throw executeCase.value

    return BaseProjectAccept.OK<SendLoginCodeUseCase.Output>(executeCase.value)
  }
}
