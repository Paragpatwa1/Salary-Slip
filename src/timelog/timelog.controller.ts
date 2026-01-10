import { Controller, Get, Param } from '@nestjs/common';
import { TimeLogService } from './timelog.service';

@Controller('timelog')
export class TimeLogController {
  constructor(private readonly service: TimeLogService) {}

  // GET /timelog/generate/:employeeId/:datasetId
  @Get('generate/:employeeId/:datasetId')
  generate(
    @Param('employeeId') employeeId: string,
    @Param('datasetId') datasetId: string,
  ) {
    return this.service.generateDataset(Number(employeeId), Number(datasetId));
  }
}
