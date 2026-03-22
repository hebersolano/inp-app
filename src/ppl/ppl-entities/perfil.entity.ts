import {
  Column,
  CreateDateColumn,
  Entity,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Ppl } from './ppl.entity';

@Entity()
export class Perfil {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => Ppl, (ppl) => ppl.perfil)
  ppl: Ppl;

  @Column({ type: 'text' })
  perfilIzquierdo: string;

  @Column({ type: 'text' })
  perfilDerecho: string;

  @Column({ type: 'text' })
  perfilFrontal: string;

  @CreateDateColumn()
  createDate?: Date;
  @UpdateDateColumn()
  updateDate?: Date;
}
