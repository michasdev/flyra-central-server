import { ValidateLoginCodeUseCase } from '@auth/application/usecases/validateLoginCodeUseCase'
import { FakeUserRepository } from '@test/modules/user/infra/repositories/fakeUserRepository'
import { UserEntity } from '@user/domain/entities/userEntity'
import { LoginCodeErrors } from '@auth/domain/errors/loginCodeErrors'
import { ValidateUserErrors } from '@auth/domain/errors/validateUserErrors'
import {
  VerificationCodeEntity,
  VerificationCodeType
} from '@auth/domain/entities/verificationCodeEntity'
import { FakeVerificationCodeRepository } from '@test/modules/auth/infra/repositories/fakeVerificationCodeRepository'
import { makeUser } from '@user/domain/factories/userFactory'

describe('ValidateLoginCodeUseCase', () => {
  let validateLoginCodeUseCase: ValidateLoginCodeUseCase
  let userRepository: FakeUserRepository
  let verificationCodeRepository: FakeVerificationCodeRepository

  beforeEach(() => {
    userRepository = new FakeUserRepository()
    verificationCodeRepository = new FakeVerificationCodeRepository()
    validateLoginCodeUseCase = new ValidateLoginCodeUseCase(
      userRepository,
      verificationCodeRepository,
      {} as any // Mock do LoginCodeMailerUseCase
    )
  })

  it('should return an error if user is not found', async () => {
    const result = await validateLoginCodeUseCase.run({
      email: 'nonexistentuser@example.com',
      code: 'someCode'
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(LoginCodeErrors.UserNotFound)
  })

  it('should return an error if user is not validated', async () => {
    const user = makeUser({ isVerified: false })
    await userRepository.create(user)

    const result = await validateLoginCodeUseCase.run({
      email: user.email,
      code: 'someCode'
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(ValidateUserErrors.UserNotValidated)
  })

  it('should return an error if the code is invalid or expired', async () => {
    const user = makeUser({ isVerified: true })
    await userRepository.create(user)

    // Criando um código de verificação válido, mas expirado ou já usado
    const verificationCode = new VerificationCodeEntity({
      userId: user.id,
      used: true,
      expiresAt: new Date(Date.now() - 1000), // Data expirada
      type: VerificationCodeType.LOGIN_CODE
    })
    await verificationCodeRepository.create(verificationCode)

    const result = await validateLoginCodeUseCase.run({
      email: user.email,
      code: verificationCode.code
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(LoginCodeErrors.InvalidOrExpiredCode)
  })

  it('should return the user if the code is valid and not used', async () => {
    const user = makeUser({ isVerified: true })
    await userRepository.create(user)

    // Criando um código de verificação válido e não utilizado
    const verificationCode = new VerificationCodeEntity({
      userId: user.id,
      used: false,
      expiresAt: new Date(Date.now() + 1000 * 60 * 15), // 15 minutos
      type: VerificationCodeType.LOGIN_CODE
    })
    await verificationCodeRepository.create(verificationCode)

    const result = await validateLoginCodeUseCase.run({
      email: user.email,
      code: verificationCode.code
    })

    expect(result.isRight()).toBe(true)
    expect(result.value.getResult()).toEqual(user) // Retornando o usuário
  })

  it('should update the code to "used" when successfully validated', async () => {
    const user = makeUser({ isVerified: true })
    await userRepository.create(user)

    const verificationCode = new VerificationCodeEntity({
      userId: user.id,
      used: false,
      expiresAt: new Date(Date.now() + 1000 * 60 * 15), // 15 minutos
      type: VerificationCodeType.LOGIN_CODE
    })
    await verificationCodeRepository.create(verificationCode)

    await validateLoginCodeUseCase.run({
      email: user.email,
      code: verificationCode.code
    })
    
    const updatedCode = await verificationCodeRepository.findByCode(
      verificationCode.code,
      VerificationCodeType.LOGIN_CODE,
      user.id
    )

    expect(updatedCode).toBeDefined()
    expect(updatedCode!.used).toBe(true)
  })
})
