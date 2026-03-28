import {
  IsDate,
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  Matches,
} from 'class-validator';
import { PplOrganizacion } from '../ppl-enum/ppl-organizacion.enum';

export class CreatePplDto {
  @Matches(/^\d{5}$/, {
    message: 'Formato no valido. Numero de expediente de 5 dígitos',
  })
  @Length(5)
  @IsNotEmpty()
  expediente: string;

  @Matches(/^[A-Za-zÁÉÍÓÚáéíóúÑñ]+$/, { message: 'Caracteres no validos' })
  @Length(2, 50)
  @IsNotEmpty()
  primerNombre: string;

  @Matches(/^[A-Za-zÁÉÍÓÚáéíóúÑñ]+$/, { message: 'Caracteres no validos' })
  @Length(2, 50)
  @IsOptional()
  segundoNombre?: string;

  @Matches(/^[A-Za-zÁÉÍÓÚáéíóúÑñ]+$/, { message: 'Caracteres no validos' })
  @Length(2, 50)
  @IsNotEmpty()
  primerApellido: string;

  @Matches(/^[A-Za-zÁÉÍÓÚáéíóúÑñ]+$/, { message: 'Caracteres no validos' })
  @Length(2, 50)
  @IsOptional()
  segundoApellido?: string;

  @Length(2, 50)
  @IsOptional()
  alias?: string;

  @Matches(/^\d{13}$/, {
    message: 'Formato no valido. DNI de 13 dígitos',
  })
  @Length(5)
  @IsNotEmpty()
  dni: string;

  @IsDateString()
  fechaNacimiento: string;

  @IsString()
  lugarNacimiento?: string;

  @IsEnum(PplOrganizacion)
  @IsNotEmpty()
  organizacion: PplOrganizacion;

  @IsDate()
  fechaIngreso: string;

  @IsString()
  delito: string;

  @IsString()
  perjudicado: string;

  @IsString()
  condicionJuridica: string;

  @IsString()
  perfil: string;
}
