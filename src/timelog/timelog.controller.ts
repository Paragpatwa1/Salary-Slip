import { Controller, Get, Param } from '@nestjs/common';
import { TimeLogService } from './timelog.service';

@Controller('timelog')
export class TimeLogController {
  constructor(private readonly service: TimeLogService) {}

  // GET /timelog/generate/:employeeId/:type
  @Get('generate/:employeeId/:type')
  generate(
    @Param('employeeId') employeeId: number,
    @Param('type') type: number,
  ) {
    return this.service.generateDataset(Number(employeeId), Number(type));
  }
}
