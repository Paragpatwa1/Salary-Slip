import { Controller, Get, Post, Body } from '@nestjs/common';
import { EmployeeService } from './employee.service';

@Controller('employees')
export class EmployeeController {
  constructor(private readonly service: EmployeeService) {}

  // ✅ GET LIST
  @Get('list')
  getEmployees() {
    return this.service.getEmployeeList();
  }

  // ✅ CREATE EMPLOYEE  (THIS WAS MISSING)
  @Post()
  createEmployee(
    @Body()
    body: {
      name: string;
      salary: number;
      is_pf_applicable: boolean;
    },
  ) {
    return this.service.createEmployee(body);
  }
}
