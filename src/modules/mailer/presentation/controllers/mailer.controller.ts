import {
  Controller,
  Get,
} from '@nestjs/common'
import { Public } from '@shared/decorators/isPublic.decorator'
import { SendValidateAccountEmailUseCase } from 'src/modules/mailer/application/usecases/sendValidateAccountEmailUseCase'
import { CheckResultInterceptor } from '@shared/domain/core/checkResult.interceptor'

@Controller('mail')
export class MailerController {
  constructor(private readonly sendValidateAccountEmailUseCase: SendValidateAccountEmailUseCase) {}

  @Get('test')
  @Public()
  async test() {
    // const result = await this.sendValidateAccountEmailUseCase.run({ to: 'michelfreitas2018@gmail.com' })

    // return CheckResultInterceptor(result)
    return 'not implemented'
  }
}
