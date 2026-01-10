import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('configure')
export class Config {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  settings!: string;

  @Column()
  value!: string;
}
