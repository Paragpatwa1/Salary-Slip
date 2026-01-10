import { Injectable, NotFoundException } from '@nestjs/common';
import { EmployeeService } from '../employee/employee.service';
import { AttendanceService } from '../attendance/attendance.service';
import { TimeLogService } from '../timelog/timelog.service';

@Injectable()
export class SalaryService {
  constructor(
    private readonly employeeService: EmployeeService,
    private readonly attendanceService: AttendanceService,
    private readonly timeLogService: TimeLogService,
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

    const paidLeaves = 1;
    const unpaidLeave = Math.max(0, attendance.leaveTaken - paidLeaves);
    const perDaySalary = emp.salary / 30;
    const leaveDeduction = unpaidLeave * perDaySalary;

    const totalSalary = emp.salary;
    const baseSalary = totalSalary * 0.4;
    const hra = baseSalary * 0.4;
    const ta = baseSalary * 0.1;
    const da = baseSalary * 0.15;

    const bonus = totalSalary - (baseSalary + hra + ta + da);

    let pf = 0;
    let pfNote: string | null = null;

    if (emp.is_pf_applicable) {
      if (totalSalary <= 30000) {
        pf = baseSalary * 0.24;
      } else {
        pf = 0;
        pfNote = 'PF not applicable for salary above 30000';
      }
    }

    const professionalTax = 200;
    const netSalary = totalSalary - pf - professionalTax - leaveDeduction;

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

  // 🔥 NEW PAYROLL ENGINE
  async calculateUsingDataset(employeeId: number, datasetId: number) {
    await this.timeLogService.clearEmployeeLogs(employeeId);
    await this.timeLogService.generateDataset(employeeId, datasetId);
    return this.calculateSalary(employeeId);
  }
}
