import { ResetPasswordUseCase } from '@auth/application/usecases/resetPasswordUseCase'
import { ResetPasswordDTO } from '@auth/infra/controllers/reset-password/resetPassword.dto'
import { Controller, Inject, Post } from '@nestjs/common'
import { BaseController, UseCaseContract } from '@shared/domain/contracts'
import { BaseProjectAccept } from '@shared/domain/services/protocols/baseProjectAccept'

@Controller('auth')
export default class ResetPasswordController
  implements
    BaseController<ResetPasswordUseCase.Input, ResetPasswordUseCase.Output>
{
  constructor(
    @Inject(ResetPasswordUseCase.PROVIDER)
    private readonly resetPasswordUseCase: UseCaseContract<
      ResetPasswordUseCase.Input,
      ResetPasswordUseCase.Output
    >
  ) {}

  @Post('reset-password')
  async perform({ code, newPassword }: ResetPasswordDTO) {
    const request = await this.resetPasswordUseCase.resolve({
      code,
      newPassword
    })
    if (request.isLeft()) {
      throw request.value
    }
    return BaseProjectAccept.OK<ResetPasswordUseCase.Output>(request.value)
    //ver como trata o throw e tbm ver o app.ts q fica dentro da pasta main do outro projeto
  }
}
