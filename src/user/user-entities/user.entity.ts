import { Exclude } from 'class-transformer';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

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
    nullable: false,
    unique: true,
  })
  email: string;

  @Exclude()
  @Column({
    type: 'varchar',
    length: 96,
    nullable: false,
  })
  password: string;
}
