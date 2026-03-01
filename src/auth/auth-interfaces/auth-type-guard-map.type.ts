import { AccessTokenGuard } from '../auth-guards/access-token.guard';

export type AuthTypeGuardMap = {
  Bearer: AccessTokenGuard;
  none: {
    canActivate: () => boolean;
  };
};
