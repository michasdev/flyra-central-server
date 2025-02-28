import { SendLoginCodeUseCase } from '@auth/application/usecases/sendLoginCodeUseCase'
import { FakeUserRepository } from '@test/modules/user/infra/repositories/fakeUserRepository'
import { LoginCodeMailerUseCase } from '@mailer/application/usecases/loginCodeMailerUseCase'
import { makeUser } from '@user/domain/factories/userFactory'
import { LoginCodeErrors } from '@auth/domain/errors/loginCodeErrors'
import { SmtpErrors } from '@mailer/domain/errors/gmailSmtpErrors'
import { FakeVerificationCodeRepository } from '@test/modules/auth/infra/repositories/fakeVerificationCodeRepository'
import { SMTPErrorHandlerUseCase } from '@mailer/application/usecases/smtpErrorHandlerUseCase'
import { MailerService } from '@nestjs-modules/mailer'

class FakeMailService extends MailerService {
  constructor() {
    super(
      {
        transport: {
          host: '',
          port: 0,
          secure: false,
          auth: {
            user: '',
            pass: ''
          }
        },
        options: {}
      },
      { createTransport: jest.fn() }
    )
  }

  async sendMail({ to, code }: { to: string; code: string }) {
    return { isLeft: () => false, value: null }
  }
}

describe('SendLoginCodeUseCase', () => {
  let sendLoginCodeUseCase: SendLoginCodeUseCase
  let userRepository: FakeUserRepository
  let verificationCodeRepository: FakeVerificationCodeRepository
  let loginCodeMailer: LoginCodeMailerUseCase
  let fakeMailService: FakeMailService
  let smtpErrorHandlerUseCase: SMTPErrorHandlerUseCase

  beforeEach(() => {
    userRepository = new FakeUserRepository()
    verificationCodeRepository = new FakeVerificationCodeRepository()
    fakeMailService = new FakeMailService()
    smtpErrorHandlerUseCase = new SMTPErrorHandlerUseCase()
    loginCodeMailer = new LoginCodeMailerUseCase(
      fakeMailService,
      smtpErrorHandlerUseCase
    )

    sendLoginCodeUseCase = new SendLoginCodeUseCase(
      userRepository,
      verificationCodeRepository,
      loginCodeMailer
    )
  })

  it('should send a login code if user is found and verified', async () => {
    const user = makeUser({ isVerified: true })
    await userRepository.create(user)

    const result = await sendLoginCodeUseCase.resolve({ email: user.email })

    expect(result.isRight()).toBe(true)
    expect(result.value.getResult().success).toBe(true)
    expect(result.value.getResult().message).toBe('Email enviado com sucesso')
  })

  it('should return an error if the user is not verified', async () => {
    const user = makeUser({ isVerified: false })
    await userRepository.create(user)

    const result = await sendLoginCodeUseCase.resolve({ email: user.email })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(LoginCodeErrors.UserNotValidated)
  })

  it('should return an error if the user is not found', async () => {
    const result = await sendLoginCodeUseCase.resolve({
      email: 'nonexistent@example.com'
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(LoginCodeErrors.UserNotFound)
  })
})
