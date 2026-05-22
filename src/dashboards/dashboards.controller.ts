import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DashboardsService } from './dashboards.service';

@Controller('dashboards/widgets')
export class DashboardsController {
  constructor(private readonly dashboardsService: DashboardsService) {}

  @Post()
  create(@Body() dto: any) {
    return this.dashboardsService.createWidget(dto);
  }

  @Get()
  findAll() {
    return this.dashboardsService.findAllWidgets();
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: any) {
    return this.dashboardsService.updateWidget(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.dashboardsService.deleteWidget(id);
  }
}
