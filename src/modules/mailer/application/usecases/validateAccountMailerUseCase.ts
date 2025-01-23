import { IUseCaseContract } from '@shared/domain/contracts/useCase.contract'
import { Either, Result, UseCaseError, left, right } from '@shared/domain/core'
import { HttpStatus, Injectable } from '@nestjs/common'
// import { SendValidateAccountEmailErrors } from '@user/domain/errors/SendValidateAccountEmailErrors'
import { InjectQueue } from '@nestjs/bull'
import { Queue } from 'bull'

type TValidateAccountMailerUseCaseInput = {
  to: string
}

type TValidateAccountMailerUseCaseOutput = Either<
  //   SendValidateAccountEmailErrors.UserNotFound,
  Result<UseCaseError>,
  Result<{
    message: string
    success: boolean
    jobId: string
  }>
>

@Injectable()
export class ValidateAccountMailerUseCase
  implements
    IUseCaseContract<
      TValidateAccountMailerUseCaseInput,
      TValidateAccountMailerUseCaseOutput
    >
{
  constructor(
    @InjectQueue('emailSending') private readonly emailQueue: Queue
  ) {}

  async run(
    data: TValidateAccountMailerUseCaseInput
  ): Promise<TValidateAccountMailerUseCaseOutput> {
    const job = await this.emailQueue.add('sendValidateAccountEmail', {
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
