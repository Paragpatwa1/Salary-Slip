import { Controller, Post, Body } from '@nestjs/common';
import { SalaryService } from './salary.service';

@Controller('salary')
export class SalaryController {
  constructor(private readonly service: SalaryService) {}

  // old API
  @Post()
  getSalary(@Body('employeeId') employeeId: number) {
    return this.service.calculateSalary(employeeId);
  }

  // 🔥 NEW AUTO PAYROLL API
  @Post('calculate')
  calculateSalaryWithDataset(
    @Body() body: { employeeId: number; datasetId: number },
  ) {
    return this.service.calculateUsingDataset(body.employeeId, body.datasetId);
  }
}
