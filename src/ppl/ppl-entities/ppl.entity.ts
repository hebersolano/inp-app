import {
  Column,
  CreateDateColumn,
  Entity,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { CondicionJuridica } from '../ppl-enum/condicion-juridica.enum';
import { PplOrganizacion } from '../ppl-enum/ppl-organizacion.enum';
import { IsDateString, MaxDate } from 'class-validator';
import { Perfil } from './perfil.entity';

@Entity()
export class Ppl {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 5, nullable: false, unique: true })
  expediente: string;

  // DATOS PERSONALES
  @Column({
    type: 'varchar',
    length: 96,
    nullable: false,
  })
  primerNombre: string;

  @Column({
    type: 'varchar',
    length: 96,
    nullable: true,
  })
  segundoNombre?: string;

  @Column({
    type: 'varchar',
    length: 96,
    nullable: false,
  })
  primerApellido: string;

  @Column({
    type: 'varchar',
    length: 96,
    nullable: true,
  })
  segundoApellido?: string;

  @Column({
    type: 'varchar',
    length: 96,
    nullable: true,
  })
  alias?: string;

  @Column({
    type: 'varchar',
    length: 13,
    nullable: false,
    unique: true,
  })
  dni: string;

  @Column({ type: 'date', nullable: false })
  @IsDateString()
  @MaxDate(new Date())
  fechaNacimiento: string;

  @Column({
    type: 'varchar',
    nullable: true,
  })
  lugarNacimiento?: string;

  @Column({
    type: 'enum',
    enum: PplOrganizacion,
    nullable: false,
  })
  organizacion: PplOrganizacion;

  // DATOS PENAL
  @Column({ type: 'date' })
  @IsDateString()
  @MaxDate(new Date())
  fechaIngreso: string;

  // DATOS LEGALES
  @Column({
    type: 'text',
    nullable: false,
  })
  delito: string;

  @Column({
    type: 'text',
    nullable: false,
  })
  perjudicado: string;

  @Column({
    type: 'enum',
    enum: CondicionJuridica,
    nullable: false,
  })
  condicionJuridica: CondicionJuridica;

  @Column({
    type: 'text',
    nullable: false,
  })
  juzgado: string;

  @OneToOne(() => Perfil, (perfil) => perfil.ppl)
  perfil: Perfil;

  @CreateDateColumn()
  createDate?: Date;
  @UpdateDateColumn()
  updateDate?: Date;
}
