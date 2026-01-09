// employee.entity.ts
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('employee')
export class Employee {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column('decimal')
  salary: number;

  @Column({ default: false })
  is_pf_applicable: boolean;
}
