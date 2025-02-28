import {
  Body,
  Controller,
  Post,
} from '@nestjs/common'
import { CreateUserDTO } from '@user/application/dtos/createUser.dto'
import { CreateUserUseCase } from '@user/application/usecases/createUserUseCase'
import { CheckResultInterceptor } from '@shared/domain/core/checkResult.interceptor'
import { ApiTags } from '@nestjs/swagger'
import { Public } from '@shared/decorators/isPublic.decorator'

@ApiTags('User')
@Controller('user')
export class UserController {
  constructor(private readonly createUserUseCase: CreateUserUseCase) {}
  
  @Public()
  @Post('/create')
  async create(@Body() user: CreateUserDTO) {
    const result = await this.createUserUseCase.resolve(user)
    return CheckResultInterceptor(result)
  }
}
