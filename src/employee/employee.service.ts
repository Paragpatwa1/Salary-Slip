import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Employee } from './employee.entity';

@Injectable()
export class EmployeeService {
  constructor(
    @InjectRepository(Employee)
    private readonly employeeRepo: Repository<Employee>,
  ) {}

  // ✅ GET employee list (already used)
  async getEmployeeList() {
    return this.employeeRepo.find({
      select: ['id', 'name'],
    });
  }

  // ✅ GET employee by id (already used)
  async getEmployeeById(id: number) {
    return this.employeeRepo.findOne({
      where: { id },
    });
  }

  // ✅ CREATE employee (THIS WAS MISSING)
  async createEmployee(data: {
    name: string;
    salary: number;
    is_pf_applicable: boolean;
  }) {
    const employee = this.employeeRepo.create(data);
    return this.employeeRepo.save(employee);
  }
}
