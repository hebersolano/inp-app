import {
  forwardRef,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { UserService } from 'src/user/user.service';
import { SignInDto } from './auth-dtos/signin.dto';
import { HashingProvider } from './auth-providers/hashing.provider';
import { TokenProvider } from './auth-providers/token.provider';
import { RefreshTokenDto } from './auth-dtos/refresh-token.dto';
import { RefreshTokenData } from './auth-interfaces/user-payload.type';

@Injectable()
export class AuthService {
  constructor(
    @Inject(forwardRef(() => UserService))
    private readonly usersService: UserService,

    private readonly hashingProvider: HashingProvider,

    private readonly tokenProvider: TokenProvider,
  ) {}

  /**
   * Authenticate user by credentials: email and password
   * @param signInDto
   */
  async signIn(signInDto: SignInDto) {
    // find the user using email
    const user = await this.usersService.findOneBy({ email: signInDto.email });

    //TODO resolve case when user does not have a password yet because it signed up with oauth
    if (!user.password) throw new Error("User doesn't have a password yet");

    // compare password to the hash
    const isAuthenticated = await this.hashingProvider.comparePassword(
      signInDto.password,
      user.password,
    );
    if (!isAuthenticated)
      throw new UnauthorizedException('Password or email is incorrect');

    const [accessToken, refreshToken] =
      await this.tokenProvider.generateTokens(user);

    //TODO send confirmation

    return { accessToken, refreshToken };
  }

  /**
   *
   * @param refreshTokenDto
   * @returns object<accessToken: string; refreshToken: string>;
   */
  async refreshTokes(refreshTokenDto: RefreshTokenDto) {
    // verify refresh token
    const payload = await this.tokenProvider.verifyToken<RefreshTokenData>(
      refreshTokenDto.refreshToken,
    );
    // fetch user from DB
    const user = await this.usersService.findOneBy({
      id: payload.uid,
    });
    // generate tokes
    const [accessToken, refreshToken] =
      await this.tokenProvider.generateTokens(user);

    return { accessToken, refreshToken };
  }
}
