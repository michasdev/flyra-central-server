import {
  ClassSerializerInterceptor,
  Controller,
  Inject,
  Post,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common'
import { ApiOperation } from '@nestjs/swagger'

import { UseCaseContract } from '@shared/domain/contracts'
import { BaseProjectAccept } from '@shared/domain/protocols/baseProjectAccept'
import { CurrentUser } from '@shared/infra/decorators/currentUser.decorator'
import { Public } from '@shared/infra/decorators/is-public.decorator'

import { SignInUseCase } from '@auth/application/useCases/validation/sign-in.useCase'
import { ValidateUserUseCase } from '@auth/application/useCases/validation/validate-user.useCase'
import { LocalAuthGuard } from '@auth/infra/guards/local.guard'

@Controller('auth/sign-in')
export class SignInController {
  constructor(
    @Inject(SignInUseCase.PROVIDER)
    private readonly useCase: UseCaseContract<
      SignInUseCase.Input,
      SignInUseCase.Output
    >,
  ) {}
  @UseInterceptors(ClassSerializerInterceptor)
  @Post()
  @ApiOperation({
    summary:
      'Sign in a user with the provided credentials and return a JWT token',
  })
  @Public()
  @UseGuards(LocalAuthGuard)
  public async execute(@CurrentUser() req: ValidateUserUseCase.Output) {
    const executeCase = await this.useCase.resolve({ user: req.user })

    if (executeCase.isLeft()) throw executeCase.value

    return BaseProjectAccept.OK<SignInUseCase.Output>(executeCase.value)
  }
}
