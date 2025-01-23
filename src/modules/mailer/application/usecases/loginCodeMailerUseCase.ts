import { IUseCaseContract } from '@shared/domain/contracts/useCase.contract'
import { Either, Result, UseCaseError, left, right } from '@shared/domain/core'
import { HttpStatus, Injectable } from '@nestjs/common'
import { InjectQueue } from '@nestjs/bull'
import { Queue } from 'bull'

type TLoginCodeMailerUseCaseInput = {
  to: string
}

type TLoginCodeMailerUseCaseOutput = Either<
  Result<UseCaseError>,
  Result<{
    message: string
    success: boolean
    jobId: string
  }>
>

@Injectable()
export class LoginCodeMailerUseCase
  implements
    IUseCaseContract<
      TLoginCodeMailerUseCaseInput,
      TLoginCodeMailerUseCaseOutput
    >
{
  constructor(
    @InjectQueue('emailSending') private readonly emailQueue: Queue
  ) {}

  async run(
    data: TLoginCodeMailerUseCaseInput
  ): Promise<TLoginCodeMailerUseCaseOutput> {
    const job = await this.emailQueue.add('sendLoginCodeEmail', {
      data
    })

    return right(
      Result.ok({
        message: 'Email enviado com sucesso',
        success: true,
        jobId: job.id.toString()
      }),
      HttpStatus.CREATED
    )
  }
}
