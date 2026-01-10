import { Controller, Get } from '@nestjs/common';

@Controller('datasets')
export class DatasetController {
  @Get()
  getDatasets() {
    return [
      {
        id: 1,
        name: 'Dataset 1',
        description: 'Break every 45 minutes (~9.5 hours/day)',
        hoursPerDay: 9.5,
      },
      {
        id: 2,
        name: 'Dataset 2',
        description: 'Break every 2 hours (8 hours/day)',
        hoursPerDay: 8,
      },
      {
        id: 3,
        name: 'Dataset 3',
        description: 'Random breaks (8 hours/day)',
        hoursPerDay: 8,
      },
      {
        id: 4,
        name: 'Dataset 4',
        description: 'Half day pattern (5.5 hours/day)',
        hoursPerDay: 5.5,
      },
    ];
  }
}
