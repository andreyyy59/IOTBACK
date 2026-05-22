import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { DevicesService } from './devices.service';
import { DeviceTemplate } from './device.schema';
import { TelemetryService } from '../telemetry/telemetry.service';

@Controller('devices')
export class DevicesController {
  constructor(
    private readonly devicesService: DevicesService,
    private readonly telemetryService: TelemetryService,
  ) {}

  @Post()
  create(@Body() createDeviceDto: any) {
    return this.devicesService.create(createDeviceDto);
  }

  @Get()
  findAll() {
    return this.devicesService.findAll();
  }

  @Get('templates')
  getTemplates() {
    return this.devicesService.getAllTemplates();
  }

  @Get('templates/:template/variables')
  getTemplateVariables(@Param('template') template: DeviceTemplate) {
    return this.devicesService.getVariablesForTemplate(template);
  }

  @Get('zone/:zone')
  findByZone(@Param('zone') zone: string) {
    return this.devicesService.findByZone(zone);
  }

  @Get('template/:template')
  findByTemplate(@Param('template') template: DeviceTemplate) {
    return this.devicesService.findByTemplate(template);
  }

  @Get('location/:location')
  findByLocation(@Param('location') location: string) {
    return this.devicesService.findByLocation(location);
  }

  @Get('status/:status')
  findByStatus(@Param('status') status: string) {
    return this.devicesService.findByStatus(status);
  }

  @Get('with-telemetry')
  async findAllWithTelemetry() {
    const devices = await this.devicesService.findAll();
    const telemetryMap = await this.telemetryService.getAllDeviceLatestTelemetry();

    return devices.map(device => ({
      ...device,
      currentValues: telemetryMap.get(device.deviceId)?.currentValues || device.currentValues || {},
      lastUpdated: telemetryMap.get(device.deviceId)?.lastUpdated || device.lastUpdated,
      status: this.calculateStatus(device, telemetryMap.get(device.deviceId))
    }));
  }

  private calculateStatus(device: any, telemetry?: { currentValues: Record<string, any>; lastUpdated: Date }): string {
    if (!telemetry) return device.status || 'offline';

    // Check for critical values
    const criticalThresholds: Record<string, { threshold: number; variable: string }> = {
      temperatureC: { threshold: 45, variable: 'temperature' },
      humidityPercent: { threshold: 85, variable: 'humidity' },
      smokeLevelPercent: { threshold: 500, variable: 'smokeLevel' },
    };

    for (const [telemetryVar, config] of Object.entries(criticalThresholds)) {
      const dashboardVar = this.telemetryService['mapVariableName'](telemetryVar);
      const value = telemetry?.currentValues?.[dashboardVar];
      if (value !== undefined && Number(value) >= config.threshold) {
        return 'critical';
      }
    }

    // Check if device has recent data (within 5 minutes)
    if (telemetry?.lastUpdated) {
      const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
      if (new Date(telemetry.lastUpdated) < fiveMinutesAgo) {
        return 'offline';
      }
    }

    return 'online';
  }

  @Get('deviceId/:deviceId')
  findByDeviceId(@Param('deviceId') deviceId: string) {
    return this.devicesService.findByDeviceId(deviceId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.devicesService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateDeviceDto: any) {
    return this.devicesService.update(id, updateDeviceDto);
  }

  @Put('deviceId/:deviceId/values')
  updateValues(@Param('deviceId') deviceId: string, @Body() values: Record<string, any>) {
    return this.devicesService.updateValues(deviceId, values);
  }

  @Put('deviceId/:deviceId/status')
  updateStatus(@Param('deviceId') deviceId: string, @Body('status') status: string) {
    return this.devicesService.updateStatus(deviceId, status);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.devicesService.delete(id);
  }
}
