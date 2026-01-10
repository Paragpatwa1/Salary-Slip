import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Employee } from './employee.entity';

@Injectable()
export class EmployeeService {
  constructor(
    @InjectRepository(Employee)
    private readonly employeeRepo: Repository<Employee>,
  ) {}

  // ✅ GET employee list (for dropdown)
  async getEmployeeList() {
    const employees = await this.employeeRepo.find({
      select: ['id', 'name', 'salary', 'is_pf_applicable'],
    });

    // UI-friendly format: "1 - Rahul"
    return employees.map((emp) => ({
      id: emp.id,
      label: `${emp.id} - ${emp.name}`,
      name: emp.name,
      salary: emp.salary,
      is_pf_applicable: emp.is_pf_applicable,
    }));
  }

  // ✅ GET employee by id
  async getEmployeeById(id: number) {
    return this.employeeRepo.findOne({
      where: { id },
    });
  }

  // ✅ CREATE employee with PF ceiling validation
  async createEmployee(data: {
    name: string;
    salary: number;
    is_pf_applicable: boolean;
  }) {
    // PF ceiling rule
    if (data.is_pf_applicable && data.salary > 30000) {
      throw new BadRequestException(
        'PF is not allowed for salary above 30000. Please select PF = No.',
      );
    }

    const employee = this.employeeRepo.create(data);
    return this.employeeRepo.save(employee);
  }
}
