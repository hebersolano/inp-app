import {
  Column,
  CreateDateColumn,
  Entity,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { PPL } from './ppl.entity';

@Entity()
export class Perfil {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => PPL, (ppl) => ppl.perfil)
  ppl: PPL;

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
