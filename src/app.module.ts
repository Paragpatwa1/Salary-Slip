import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';

import { EmployeeModule } from './employee/employee.module';
import { TimeLogModule } from './timelog/timelog.module';
import { SalaryModule } from './salary/salary.module';
import { AttendanceModule } from './attendance/attendance.module';

@Module({
  imports: [
    // .env loader
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // PostgreSQL
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      autoLoadEntities: true,
      synchronize: true,
    }),

    EmployeeModule,
    TimeLogModule,
    AttendanceModule,
    SalaryModule,
  ],
})
export class AppModule {}
