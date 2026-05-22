import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { TelemetryService } from './telemetry.service';

@Controller('telemetry')
export class TelemetryController {
  constructor(private readonly telemetryService: TelemetryService) {}

  @Post()
  create(@Body() createTelemetryDto: any) {
    return this.telemetryService.create(createTelemetryDto);
  }

  @Post('bulk')
  createBulk(@Body() data: { deviceId: string; variable: string; value: number | boolean | string; timestamp?: Date }[]) {
    return this.telemetryService.createBulk(data);
  }

  @Post('device/:deviceId')
  createFromDevice(
    @Param('deviceId') deviceId: string,
    @Body() values: Record<string, number | boolean | string>,
  ) {
    const data = Object.entries(values).map(([variable, value]) => ({
      deviceId,
      variable,
      value,
    }));
    return this.telemetryService.createBulk(data);
  }

  @Get()
  findAll(@Query('limit') limit?: string) {
    return this.telemetryService.findAll(limit ? parseInt(limit) : 100);
  }

  @Get('device/:deviceId')
  findByDevice(
    @Param('deviceId') deviceId: string,
    @Query('limit') limit?: string,
  ) {
    return this.telemetryService.findByDevice(deviceId, limit ? parseInt(limit) : 100);
  }

  @Get('device/:deviceId/variable/:variable')
  findByDeviceAndVariable(
    @Param('deviceId') deviceId: string,
    @Param('variable') variable: string,
    @Query('limit') limit?: string,
  ) {
    return this.telemetryService.findByDeviceAndVariable(
      deviceId,
      variable,
      limit ? parseInt(limit) : 100,
    );
  }

  @Get('device/:deviceId/latest')
  getLatestByDevice(@Param('deviceId') deviceId: string) {
    return this.telemetryService.getLatestByDevice(deviceId);
  }

  @Get('device/:deviceId/latest-values')
  getLatestValues(@Param('deviceId') deviceId: string) {
    return this.telemetryService.getLatestValues(deviceId);
  }

  @Get('device/:deviceId/stats/:variable')
  getVariableStats(
    @Param('deviceId') deviceId: string,
    @Param('variable') variable: string,
    @Query('hours') hours?: string,
  ) {
    return this.telemetryService.getVariableStats(
      deviceId,
      variable,
      hours ? parseInt(hours) : 24,
    );
  }

  @Get('device/:deviceId/timeseries')
  getTimeSeriesData(
    @Param('deviceId') deviceId: string,
    @Query('variable') variable: string,
    @Query('start') start: string,
    @Query('end') end: string,
    @Query('interval') interval?: string,
  ) {
    return this.telemetryService.getTimeSeriesData(
      deviceId,
      variable,
      new Date(start),
      new Date(end),
      interval ? parseInt(interval) : 5,
    );
  }

  @Get('sensor/:sensorId')
  findBySensor(
    @Param('sensorId') sensorId: string,
    @Query('limit') limit?: string,
  ) {
    return this.telemetryService.findBySensor(sensorId, limit ? parseInt(limit) : 100);
  }

  @Get('device/:deviceId/range')
  findByTimeRange(
    @Param('deviceId') deviceId: string,
    @Query('start') start: string,
    @Query('end') end: string,
  ) {
    return this.telemetryService.findByTimeRange(
      deviceId,
      new Date(start),
      new Date(end),
    );
  }

  @Get('sensor/:sensorId/stats')
  getStats(
    @Param('sensorId') sensorId: string,
    @Query('hours') hours?: string,
  ) {
    return this.telemetryService.getStats(sensorId, hours ? parseInt(hours) : 24);
  }

  @Post('simulation/start')
  startSimulation() {
    return this.telemetryService.startSimulation();
  }

  @Post('simulation/stop')
  stopSimulation() {
    return this.telemetryService.stopSimulation();
  }

  @Get('simulation/status')
  getSimulationStatus() {
    return this.telemetryService.getSimulationStatus();
  }
}
