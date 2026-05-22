import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TelemetryController } from './telemetry.controller';
import { TelemetryService } from './telemetry.service';
import { Telemetry, TelemetrySchema } from './telemetry.schema';
import { SimulationService } from './simulation.service';
import { Device, DeviceSchema } from '../devices/device.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Telemetry.name, schema: TelemetrySchema },
      { name: Device.name, schema: DeviceSchema },
    ]),
  ],
  controllers: [TelemetryController],
  providers: [TelemetryService, SimulationService],
  exports: [TelemetryService, SimulationService],
})
export class TelemetryModule {}
