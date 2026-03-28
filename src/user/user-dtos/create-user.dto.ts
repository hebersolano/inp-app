import { Exclude, Transform } from 'class-transformer';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  Length,
  Matches,
} from 'class-validator';

function transFn({ value }) {
  return String(value).trim().toLocaleLowerCase();
}

export class CreateUserDto {
  @Length(3, 50)
  @IsNotEmpty()
  primerNombre: string;

  @Length(1, 50)
  @IsOptional()
  segundoNombre?: string;

  @Length(3, 50)
  @IsNotEmpty()
  primerApellido: string;

  @Length(1, 50)
  @IsOptional()
  segundoApellido?: string;

  @Transform(transFn)
  @IsEmail()
  @Length(1, 254)
  @IsNotEmpty()
  email: string;

  @Exclude({ toPlainOnly: true })
  @Matches(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/, {
    message:
      '8 caracteres mínimos requeridos, al menos una letra, un numero y un carácter especial',
  })
  @Length(8, 50)
  @IsNotEmpty()
  password: string;
}
