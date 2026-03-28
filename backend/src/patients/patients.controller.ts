import { Controller, Get, Param, Query } from '@nestjs/common';
import { PatientsService } from './patients.service';
import { AnalyticsQueryDto } from './dto/analytics-query.dto';

@Controller('patients')
export class PatientsController {
  constructor(private readonly patientsService: PatientsService) {}

  @Get()
  getAllPatients() {
    return this.patientsService.getAllPatients();
  }

  @Get('high-heart-rate')
  getHighHeartRateEvents() {
    return this.patientsService.getHighHeartRateEvents();
  }

  @Get('request-counts')
  getRequestCounts() {
    return this.patientsService.getRequestCounts();
  }

  @Get(':id')
  getPatientById(@Param('id') id: string) {
    return this.patientsService.getPatientById(id);
  }

  @Get(':id/analytics')
  getAnalytics(@Param('id') id: string, @Query() query: AnalyticsQueryDto) {
    return this.patientsService.getHeartRateAnalytics(id, query.startDate, query.endDate);
  }
}
