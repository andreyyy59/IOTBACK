import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DashboardsService } from './dashboards.service';
import { DashboardsController } from './dashboards.controller';
import { Widget, WidgetSchema } from './widget.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: Widget.name, schema: WidgetSchema }])],
  controllers: [DashboardsController],
  providers: [DashboardsService],
  exports: [DashboardsService],
})
export class DashboardsModule {}
