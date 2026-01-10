import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';

import { EmployeeModule } from './employee/employee.module';
import { TimeLogModule } from './timelog/timelog.module';
import { SalaryModule } from './salary/salary.module';
import { AttendanceModule } from './attendance/attendance.module';
import { DatasetModule } from './datasets/dataset.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    TypeOrmModule.forRoot({
      type: 'postgres',

      // Cloud
      url: process.env.DATABASE_URL,

      // Local fallback
      host: process.env.DATABASE_URL ? undefined : process.env.DB_HOST,
      port: process.env.DATABASE_URL ? undefined : Number(process.env.DB_PORT),
      username: process.env.DATABASE_URL ? undefined : process.env.DB_USERNAME,
      password: process.env.DATABASE_URL ? undefined : process.env.DB_PASSWORD,
      database: process.env.DATABASE_URL ? undefined : process.env.DB_NAME,

      autoLoadEntities: true,
      synchronize: true,

      ssl: process.env.DATABASE_URL ? { rejectUnauthorized: false } : false,
    }),

    EmployeeModule,
    TimeLogModule,
    AttendanceModule,
    SalaryModule,
    DatasetModule, // 🔥 THIS enables /datasets
  ],
})
export class AppModule {}
