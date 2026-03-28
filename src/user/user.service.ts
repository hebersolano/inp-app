import {
  BadRequestException,
  Injectable,
  RequestTimeoutException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Repository } from 'typeorm';

import { User } from './user-entities/user.entity';
import { UserFindByQuery } from './user-types/user-find-by-query.type';
import { CreateUserDto } from './user-dtos/create-user.dto';
import { HashingProvider } from 'src/auth/auth-providers/hashing.provider';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private readonly hashingProvider: HashingProvider,
  ) {}

  async findOneBy(where: FindOptionsWhere<UserFindByQuery>): Promise<User> {
    let user: User | null = null;
    try {
      user = await this.userRepository.findOneBy(where);
    } catch {
      throw new RequestTimeoutException(
        'Unable to process request at the moment, try later',
      );
    }
    if (!user) throw new BadRequestException('User does not exists');
    return user;
  }

  async create(createUserDto: CreateUserDto) {
    // Check if user exist
    let userExists: boolean = false;
    try {
      userExists = await this.userRepository.existsBy({
        email: createUserDto.email,
      });
    } catch {
      throw new RequestTimeoutException(
        'Unable to process request at the moment, please try later',
      );
    }
    if (userExists) throw new BadRequestException('User already exists');

    // Create a new user
    createUserDto.password = await this.hashingProvider.hashPassword(
      createUserDto.password,
    );

    try {
      let newUser = this.userRepository.create(createUserDto);
      newUser = await this.userRepository.save(newUser);

      //TODO: mail service implementation
      // await this.mailService.sendUserWelcome(newUser);

      return newUser;
    } catch (error) {
      console.error('>>> create user error', error);
      throw new RequestTimeoutException(
        'Unable to process request at the moment, please try later',
        { description: 'Database connection error' },
      );
    }
  }
}
