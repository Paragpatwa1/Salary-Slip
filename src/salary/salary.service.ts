import { Injectable, NotFoundException } from '@nestjs/common';
import { EmployeeService } from '../employee/employee.service';
import { AttendanceService } from '../attendance/attendance.service';

@Injectable()
export class SalaryService {
  constructor(
    private readonly employeeService: EmployeeService,
    private readonly attendanceService: AttendanceService,
  ) {}

  async calculateSalary(employeeId: number) {
    const emp = await this.employeeService.getEmployeeById(employeeId);
    if (!emp) throw new NotFoundException('Employee not found');

   
    if (emp.salary < 12000) {
      return {
        type: 'STIPEND',
        amount: emp.salary,
      };
    }

    
    const attendance =
      await this.attendanceService.calculateMonthlyAttendance(employeeId);

    const unpaidLeave = Math.max(0, attendance.leaveTaken - 1); // 1 paid leave
    const perDaySalary = emp.salary / 30;
    const leaveDeduction = unpaidLeave * perDaySalary;

   
    const totalSalary = emp.salary;

    const baseSalary = totalSalary * 0.4;
    const hra = baseSalary * 0.4;
    const ta = baseSalary * 0.1;
    const da = baseSalary * 0.15;

   
    const bonus =
      totalSalary - (baseSalary + hra + ta + da);

    const professionalTax = 200;

    const pf = emp.is_pf_applicable ? 2880 : 0;

   
    const netSalary =
      totalSalary - pf - professionalTax - leaveDeduction;

    return {
      baseSalary,
      hra,
      ta,
      da,
      bonus,
      pf,
      professionalTax,
      leaveDeduction,
      netSalary,
    };
  }
}
