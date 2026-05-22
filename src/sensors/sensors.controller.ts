import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { SensorsService } from './sensors.service';

@Controller('sensors')
export class SensorsController {
  constructor(private readonly sensorsService: SensorsService) {}

  @Post()
  create(@Body() createSensorDto: any) {
    return this.sensorsService.create(createSensorDto);
  }

  @Get()
  findAll() {
    return this.sensorsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.sensorsService.findOne(id);
  }

  @Get('device/:deviceId')
  findByDevice(@Param('deviceId') deviceId: string) {
    return this.sensorsService.findByDevice(deviceId);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateSensorDto: any) {
    return this.sensorsService.update(id, updateSensorDto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.sensorsService.delete(id);
  }
}
