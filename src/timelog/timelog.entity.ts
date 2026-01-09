// timelog.entity.ts
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('time_log')
export class TimeLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  eid: number;

  @Column({ type: 'timestamp' })
  intime: Date;

  @Column({ type: 'timestamp' })
  outtime: Date;
}
