import { Controller, Get, Param } from '@nestjs/common';
import { SalaryService } from './salary.service';

@Controller('salary')
export class SalaryController {
  constructor(private readonly service: SalaryService) {}

  @Get(':employeeId')
  getSalary(@Param('employeeId') employeeId: string) {
    return this.service.calculateSalary(Number(employeeId));
  }
}
