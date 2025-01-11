import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
  Post,
  UseInterceptors
} from '@nestjs/common'
import { CreateUserDTO } from './dtos/createUser.dto'
import { CreateUserUseCase } from '@/domain/user/usecases/createUser/createUserUseCase'
import { CheckResultInterceptor } from '@infra/http/interceptors/checkResult.interceptor'

@Controller('user')
export class UserController {
  constructor(private readonly createUserUseCase: CreateUserUseCase) {}
  
  @UseInterceptors(ClassSerializerInterceptor)
  @Post('/create')
  async create(@Body() user: CreateUserDTO) {
    const result = await this.createUserUseCase.run(user)
    return CheckResultInterceptor(result)
  }
}
