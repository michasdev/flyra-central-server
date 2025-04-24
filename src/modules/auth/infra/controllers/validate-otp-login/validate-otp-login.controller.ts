import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Inject,
  Post,
  UseInterceptors,
} from '@nestjs/common'
import { ApiOperation } from '@nestjs/swagger'

import { UseCaseContract } from '@shared/domain/contracts'
import { BaseProjectAccept } from '@shared/domain/protocols/baseProjectAccept'
import { Public } from '@shared/infra/decorators/is-public.decorator'

import { ValidateOTPLoginUseCase } from '@auth/application/useCases/validation/validate-otp-login.useCase'
import { ValidateOTPLoginDTO } from '@auth/infra/controllers/validate-otp-login/validate-otp-login.dto'

@Controller('auth/validate-otp-login')
export class ValidateOTPLoginController {
  constructor(
    @Inject(ValidateOTPLoginUseCase.PROVIDER)
    private readonly useCase: UseCaseContract<
      ValidateOTPLoginUseCase.Input,
      ValidateOTPLoginUseCase.Output
    >,
  ) {}

  @UseInterceptors(ClassSerializerInterceptor)
  @Post()
  @ApiOperation({
    summary: 'Validate a login code sent to the user and signin',
  })
  @Public()
  public async execute(@Body() dto: ValidateOTPLoginDTO) {
    const executeCase = await this.useCase.resolve(dto)

    if (executeCase.isLeft()) throw executeCase.value

    return BaseProjectAccept.OK<ValidateOTPLoginUseCase.Output>(
      executeCase.value,
    )
  }
}
