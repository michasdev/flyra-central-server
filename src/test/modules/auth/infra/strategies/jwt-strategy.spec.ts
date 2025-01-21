import { JwtStrategy } from '@auth/infra/strategies/jwt.strategy'
import { FindUserUseCase } from '@user/application/usecases/find-user'
import { ValidateTokenUseCase } from '@auth/application/usecases/validateTokenUseCase'
import { UnauthorizedException } from '@nestjs/common'
import { Request } from 'express'
import { IUserPayload } from '@auth/domain/models/userPayload.model'
import { FakeUserRepository } from '@test/modules/database/infra/repositories/fakeUserRepository'
import { FakeAuthTokenRepository } from '@test/modules/database/infra/repositories/fakeAuthTokenRepository'
import { Left, Right } from '@shared/domain/core'

describe('JwtStrategy', () => {
  let jwtStrategy: JwtStrategy
  let findUserUseCase: FindUserUseCase
  let validateTokenUseCase: ValidateTokenUseCase
  let userRepository: FakeUserRepository
  let authTokenRepository: FakeAuthTokenRepository

  beforeEach(async () => {
    userRepository = new FakeUserRepository()
    authTokenRepository = new FakeAuthTokenRepository()
    findUserUseCase = new FindUserUseCase(userRepository)
    validateTokenUseCase = new ValidateTokenUseCase(authTokenRepository)
    jwtStrategy = new JwtStrategy(findUserUseCase, validateTokenUseCase)
  })

  it('should be defined', () => {
    expect(jwtStrategy).toBeDefined()
  })

  it('should throw UnauthorizedException if authorization header is not found', async () => {
    const req = { headers: {} } as Request
    const payload = {} as IUserPayload

    await expect(jwtStrategy.validate(req, payload)).rejects.toThrow(
      UnauthorizedException
    )
  })

  it('should throw UnauthorizedException if user is not found', async () => {
    const req = { headers: { authorization: 'Bearer token' } } as Request
    const payload = { sub: 'userId' } as IUserPayload

    const mockRun = jest.spyOn(findUserUseCase, 'run').mockResolvedValueOnce({
      isLeft: () => true,
      value: 'User not found',
      status: 404
    } as Left<any, any>)

    await expect(jwtStrategy.validate(req, payload)).rejects.toThrow(
      UnauthorizedException
    )
    expect(mockRun).toHaveBeenCalledTimes(1)

    const resolvedValue = await mockRun.mock.results[0].value

    expect(resolvedValue.isLeft()).toBeTruthy()
    expect(resolvedValue.value).toEqual('User not found')
  })

  it('should throw UnauthorizedException if JWT is not valid', async () => {
    const req = { headers: { authorization: 'Bearer token' } } as Request
    const payload = { sub: 'userId' } as IUserPayload

    const mockFindUser = jest
      .spyOn(findUserUseCase, 'run')
      .mockResolvedValueOnce({
        isLeft: () => false,
        value: { getResult: () => ({ user: {} }) }
      } as Right<any, any>)

    const mockValidateToken = jest
      .spyOn(validateTokenUseCase, 'run')
      .mockResolvedValueOnce({
        isLeft: () => true,
        value: { errorValue: () => ({ message: 'Invalid token' }) }
      } as Left<any, any>)

    await expect(jwtStrategy.validate(req, payload)).rejects.toThrow(
      UnauthorizedException
    )

    expect(mockFindUser).toHaveBeenCalledTimes(1)
    expect(mockValidateToken).toHaveBeenCalledTimes(1)

    const resolvedFindUser = await mockFindUser.mock.results[0].value
    const resolvedValidateToken = await mockValidateToken.mock.results[0].value

    expect(resolvedFindUser.isLeft()).toBeFalsy()
    expect(resolvedFindUser.value.getResult().user).toEqual({})

    expect(resolvedValidateToken.isLeft()).toBeTruthy()
    expect(resolvedValidateToken.value.errorValue()).toEqual({
      message: 'Invalid token'
    })
  })

  it('should return user payload if JWT is valid', async () => {
    const req = { headers: { authorization: 'Bearer token' } } as Request
    const payload = { sub: 'userId', createdAt: new Date() } as IUserPayload
    const user = {
      email: 'test@test.com',
      name: 'Test User',
      organizationId: 'orgId',
      role: 'role'
    }

    const mockFindUser = jest
      .spyOn(findUserUseCase, 'run')
      .mockResolvedValueOnce({
        isLeft: () => false,
        value: { getResult: () => ({ user }) }
      } as Right<any, any>)

    const mockValidateToken = jest
      .spyOn(validateTokenUseCase, 'run')
      .mockResolvedValueOnce({
        isLeft: () => false
      } as Right<any, any>)

    const result = await jwtStrategy.validate(req, payload)

    expect(result).toEqual({
      id: payload.sub,
      email: user.email,
      name: user.name,
      organizationId: user.organizationId,
      role: user.role,
      createdAt: payload.createdAt
    })

    expect(mockFindUser).toHaveBeenCalledTimes(1)
    expect(mockFindUser).toHaveBeenCalledWith({ id: payload.sub })

    expect(mockValidateToken).toHaveBeenCalledTimes(1)
    expect(mockValidateToken).toHaveBeenCalledWith({
      token: req.headers.authorization?.split(' ')[1],
      userId: payload.sub
    })

    const resolvedFindUser = await mockFindUser.mock.results[0].value
    const resolvedValidateToken = await mockValidateToken.mock.results[0].value

    expect(resolvedFindUser.isLeft()).toBeFalsy()
    expect(resolvedFindUser.value.getResult().user).toEqual(user)

    expect(resolvedValidateToken.isLeft()).toBeFalsy()
  })
})
