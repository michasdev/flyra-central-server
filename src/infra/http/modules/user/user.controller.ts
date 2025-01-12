import {
  Body,
  Controller,
  Post,
} from '@nestjs/common'
import { CreateUserDTO } from './dtos/createUser.dto'
import { CreateUserUseCase } from '@/domain/user/usecases/createUser/createUserUseCase'
import { CheckResultInterceptor } from '@infra/http/interceptors/checkResult.interceptor'
import { ApiTags } from '@nestjs/swagger'

@ApiTags('User')
@Controller('user')
export class UserController {
  constructor(private readonly createUserUseCase: CreateUserUseCase) {}
  
  @Post('/create')
  async create(@Body() user: CreateUserDTO) {
    const result = await this.createUserUseCase.run(user)
    return CheckResultInterceptor(result)
  }
}
