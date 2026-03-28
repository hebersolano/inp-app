import {
  BadRequestException,
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
  Param,
  Post,
  UseInterceptors,
} from '@nestjs/common';
import { UserService } from './user.service';
import { GetUserParamDto } from './user-dtos/get-user-param.dto';
import { AuthType } from 'src/auth/auth-enums/auth-type.enum';
import { Auth } from 'src/auth/auth-decorators/auth.decorator';
import { CreateUserDto } from './user-dtos/create-user.dto';
// import { CreateUserDto } from './user-dtos/create-user.dto';

@UseInterceptors(ClassSerializerInterceptor) // Interceptor that automatically applies class-transformer serialization rules (@Exclude()), allowing you to exclude sensitive properties (e.g., password) from response objects.
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  getUsers() {
    throw new BadRequestException();
  }

  /**
   * Get user by id parameter
   * @param id parameter
   * @returns User
   */
  @Get(':id')
  async getUser(@Param() param: GetUserParamDto) {
    return await this.userService.findOneBy({ id: param.id });
  }

  @Post()
  @Auth(AuthType.None)
  async createUser(@Body() createUserDto: CreateUserDto) {
    return await this.userService.create(createUserDto);
  }
}
