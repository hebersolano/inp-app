import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  Post,
} from '@nestjs/common';
import { UserService } from './user.service';
import { GetUserParamDto } from './user-dtos/get-user-param.dto';
import { AuthType } from 'src/auth/auth-enums/auth-type.enum';
import { Auth } from 'src/auth/auth-decorators/auth.decorator';
import { CreateUserDto } from './user-dtos/create-user.dto';
// import { CreateUserDto } from './user-dtos/create-user.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  getUsers() {
    throw new BadRequestException();
  }

  /**
   * Get user by id parameter
   * @param param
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
