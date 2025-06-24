import { Body, Controller, Inject, Post } from '@nestjs/common'
import { ApiOperation } from '@nestjs/swagger'

import { UseCaseContract } from '@shared/domain/contracts'
import { BaseProjectAccept } from '@shared/domain/protocols/baseProjectAccept'
import { Public } from '@shared/infra/decorators/is-public.decorator'

import { ResetPasswordUseCase } from '@auth/application/useCases/validation/reset-password.useCase'
import { ResetPasswordDTO } from '@auth/infra/controllers/reset-password/reset-password.dto'

@Controller('auth/reset-password')
export class ResetPasswordController {
  constructor(
    @Inject(ResetPasswordUseCase.PROVIDER)
    private readonly useCase: UseCaseContract<
      ResetPasswordUseCase.Input,
      ResetPasswordUseCase.Output
    >,
  ) {}

  @Post()
  @ApiOperation({
    summary:
      'Send a login code to the user via the provided contact information',
  })
  @Public()
  public async execute(@Body() dto: ResetPasswordDTO) {
    const executeCase = await this.useCase.resolve(dto)

    if (executeCase.isLeft()) throw executeCase.value

    return BaseProjectAccept.OK<ResetPasswordUseCase.Output>(executeCase.value)
  }
}
