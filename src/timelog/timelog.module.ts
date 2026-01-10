import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TimeLog } from './timelog.entity';
import { TimeLogService } from './timelog.service';
import { TimeLogController } from './timelog.controller';

@Module({
  imports: [TypeOrmModule.forFeature([TimeLog])],
  providers: [TimeLogService],
  controllers: [TimeLogController],

  // 🔥 THIS LINE WAS MISSING
  exports: [TimeLogService],
})
export class TimeLogModule {}
