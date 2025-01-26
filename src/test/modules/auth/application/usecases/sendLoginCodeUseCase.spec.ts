import { SendLoginCodeUseCase } from '@auth/application/usecases/sendLoginCodeUseCase'
import { FakeUserRepository } from '@test/modules/user/infra/repositories/fakeUserRepository'
import { LoginCodeMailerUseCase } from '@mailer/application/usecases/loginCodeMailerUseCase'
import { makeUser } from '@user/domain/factories/userFactory'
import { LoginCodeErrors } from '@auth/domain/errors/loginCodeErrors'
import { SmtpErrors } from '@mailer/domain/errors/gmailSmtpErrors'
import { FakeVerificationCodeRepository } from '@test/modules/auth/infra/repositories/fakeVerificationCodeRepository'
import { SMTPErrorHandlerUseCase } from '@mailer/application/usecases/smtp-error-handler.use-case'
import { MailerService } from '@nestjs-modules/mailer'

class FakeMailService extends MailerService {
  constructor() {
    super(
      {
        transport: {
          host: '', // Simulando transporte sem host
          port: 0, // Sem porta, pois não estamos enviando e-mails de verdade
          secure: false,
          auth: {
            user: '',
            pass: ''
          }
        },
        options: {} // Outras opções do serviço de e-mail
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
    // Inicializando as dependências falsas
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
    const user = makeUser({ isVerified: true }) // criando um usuário verificado
    await userRepository.create(user)

    const result = await sendLoginCodeUseCase.run({ email: user.email })

    expect(result.isRight()).toBe(true)
    expect(result.value.getResult().success).toBe(true)
    expect(result.value.getResult().message).toBe('Email enviado com sucesso')
  })

  it('should return an error if the user is not verified', async () => {
    const user = makeUser({ isVerified: false }) // criando um usuário não verificado
    await userRepository.create(user)

    const result = await sendLoginCodeUseCase.run({ email: user.email })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(LoginCodeErrors.UserNotValidated)
  })

  it('should return an error if the user is not found', async () => {
    const result = await sendLoginCodeUseCase.run({
      email: 'nonexistent@example.com'
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(LoginCodeErrors.UserNotFound)
  })
})
