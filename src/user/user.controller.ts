import { BadRequestException, Controller, Get, Param } from '@nestjs/common';
import { UserService } from './user.service';
import { GetUserParamDto } from './user-dtos/get-user-param.dto';
// import { CreateUserDto } from './user-dtos/create-user.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  getUsers() {
    throw new BadRequestException();
  }

  @Get(':id')
  async getUser(@Param() param: GetUserParamDto) {
    return await this.userService.findOneBy({ id: param.id });
  }

  // async create(createUserDto: CreateUserDto) {}
}
