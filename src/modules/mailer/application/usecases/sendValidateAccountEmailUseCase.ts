import { IUseCaseContract } from '@shared/domain/contracts/useCase.contract'
import { Either, Result, UseCaseError, left, right } from '@shared/domain/core'
import { HttpStatus, Injectable } from '@nestjs/common'
// import { SendValidateAccountEmailErrors } from '@user/domain/errors/SendValidateAccountEmailErrors'
import { InjectQueue } from '@nestjs/bull'
import { Queue } from 'bull'
import { IMailModel } from 'src/modules/mailer/domain/models/mail.model'

type TSendValidateAccountEmailUseCaseInput = {
  to: string
}

type TSendValidateAccountEmailUseCaseOutput = Either<
  //   SendValidateAccountEmailErrors.UserNotFound,
  Result<UseCaseError>,
  Result<{
    message: string
    success: boolean
    jobId: string
  }>
>

@Injectable()
export class SendValidateAccountEmailUseCase
  implements
    IUseCaseContract<
      TSendValidateAccountEmailUseCaseInput,
      TSendValidateAccountEmailUseCaseOutput
    >
{
  constructor(
    @InjectQueue('emailSending') private readonly emailQueue: Queue
  ) {}

  async run(
    data: TSendValidateAccountEmailUseCaseInput
  ): Promise<TSendValidateAccountEmailUseCaseOutput> {
    console.log('caiu use case')
    const job = await this.emailQueue.add('sendValidateAccountEmail', {
      data
    })
    console.log(job)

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
