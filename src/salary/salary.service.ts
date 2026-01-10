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

    // -------------------------------
    // 1️⃣ STIPEND CASE
    // -------------------------------
    if (emp.salary < 12000) {
      return {
        type: 'STIPEND',
        amount: emp.salary,
      };
    }

    // -------------------------------
    // 2️⃣ ATTENDANCE & LEAVE
    // -------------------------------
    const attendance =
      await this.attendanceService.calculateMonthlyAttendance(employeeId);

    const paidLeaves = 1;
    const unpaidLeave = Math.max(0, attendance.leaveTaken - paidLeaves);
    const perDaySalary = emp.salary / 30;
    const leaveDeduction = unpaidLeave * perDaySalary;

    // -------------------------------
    // 3️⃣ SALARY STRUCTURE
    // -------------------------------
    const totalSalary = emp.salary;

    const baseSalary = totalSalary * 0.4; // 40%
    const hra = baseSalary * 0.4;         // 40% of base
    const ta = baseSalary * 0.1;          // 10% of base
    const da = baseSalary * 0.15;         // 15% of base

    // -------------------------------
    // 4️⃣ BONUS
    // bonus = total - (base + hra + ta + da)
    // -------------------------------
    const bonus = totalSalary - (baseSalary + hra + ta + da);

    // -------------------------------
    // 5️⃣ DEDUCTIONS
    // -------------------------------

    // PF rule:
    // PF applies only if salary <= 30000
    let pf = 0;
    let pfNote: string | null = null;

    if (emp.is_pf_applicable) {
      if (totalSalary <= 30000) {
        pf = baseSalary * 0.24; // 24% of base
      } else {
        pf = 0;
        pfNote = 'PF not applicable for salary above 30000';
      }
    }

    // Professional tax applies to all salary employees
    const professionalTax = 200;

    // -------------------------------
    // 6️⃣ FINAL NET SALARY
    // -------------------------------
    const netSalary =
      totalSalary - pf - professionalTax - leaveDeduction;

    // -------------------------------
    // 7️⃣ ROUNDING (2 decimal places)
    // -------------------------------
    const round = (n: any) => Number(Number(n).toFixed(2));

    return {
      totalSalary: round(totalSalary),
      baseSalary: round(baseSalary),
      hra: round(hra),
      ta: round(ta),
      da: round(da),
      bonus: round(bonus),
      pf: round(pf),
      professionalTax: round(professionalTax),
      leaveDeduction: round(leaveDeduction),
      netSalary: round(netSalary),
      pfNote,
    };
  }
}
