import { Controller, Post, Param, Body } from '@nestjs/common';
import { TimeLogService } from './timelog.service';

@Controller('timelog')
export class TimeLogController {
  constructor(private readonly service: TimeLogService) {}

  @Post('generate/:type')
  generate(
    @Param('type') type: string,
    @Body('employeeId') employeeId: number,
  ) {
    return this.service.generateDataset(employeeId, Number(type));
  }
}
