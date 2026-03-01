import { PickType } from '@nestjs/mapped-types';
import { CreateUserDto } from 'src/user/user-dtos/create-user.dto';

export class LoginDto extends PickType(CreateUserDto, [
  'email',
  'password',
] as const) {}
