import { Controller, Get, Post, Body, Param, Put, Query } from '@nestjs/common';
import { AlertsService } from './alerts.service';

@Controller('alerts')
export class AlertsController {
  constructor(private readonly alertsService: AlertsService) {}

  @Post()
  create(@Body() createAlertDto: any) {
    return this.alertsService.create(createAlertDto);
  }

  @Get()
  findAll(@Query('status') status?: string) {
    return this.alertsService.findAll(status);
  }

  @Get('counts')
  getCounts() {
    return this.alertsService.getCounts();
  }

  @Get('device/:deviceId')
  findByDevice(@Param('deviceId') deviceId: string) {
    return this.alertsService.findByDevice(deviceId);
  }

  @Get('severity/:severity')
  findBySeverity(@Param('severity') severity: string) {
    return this.alertsService.findBySeverity(severity);
  }

  @Put(':id/acknowledge')
  acknowledge(@Param('id') id: string) {
    return this.alertsService.acknowledge(id);
  }
}
