import { Command } from '@nestjs/cqrs'

import { SignInUseCase } from '@auth/application/useCases/validation/sign-in.useCase'

import { UserEntity } from '@user/domain/entities/user.entity'

export class SignInCommand extends Command<SignInUseCase.Output> {
  constructor(public readonly user: UserEntity) {
    super()
  }
}
