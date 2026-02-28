import { Controller, Get, Param } from '@nestjs/common';
import { UserService } from './user.service';
import { GetUserParamDto } from './user-dtos/get-user-param.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  getUsers() {
    console.log('TEST!!!');
  }

  @Get(':id')
  async getUser(@Param() param: GetUserParamDto) {
    console.log('user:id route');
    return await this.userService.findOneBy({ id: param.id });
  }
}
