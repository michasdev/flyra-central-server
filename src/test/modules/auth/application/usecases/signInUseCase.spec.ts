import { FakeAuthTokenRepository } from '@test/modules/auth/infra/repositories/fakeAuthTokenRepository'
import { SignInUseCase } from '@auth/application/usecases/signInUseCase'
import { JwtService } from '@nestjs/jwt'
import { makeUser } from '@user/domain/factories/userFactory'

describe('SignInUseCase', () => {
  let signInUseCase: SignInUseCase
  let authTokenRepository: FakeAuthTokenRepository
  let jwtService: JwtService
  beforeEach(() => {
    authTokenRepository = new FakeAuthTokenRepository()
    jwtService = new JwtService({
      secret: 'fakeSecret',
    })
    signInUseCase = new SignInUseCase(jwtService, authTokenRepository)
  })

  it('should return user if all is successful', async () => {
    const mock = jest.spyOn(authTokenRepository, 'create')
    const fakeUser = makeUser({})

    const result = await signInUseCase.resolve({ user: fakeUser })

    expect(mock).toHaveBeenCalledTimes(1)

    expect(result.isLeft()).toBeFalsy()
    expect(result.isRight()).toBeTruthy()

    if (result.isRight()) {
      const decodedJwt = jwtService.decode(result.value.getResult().token)

      expect(decodedJwt.sub).toBe(fakeUser.id)
      expect(result.value.getResult().success).toBeTruthy()
    }
  })
})
