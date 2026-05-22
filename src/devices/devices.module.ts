import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DevicesController } from './devices.controller';
import { DevicesService } from './devices.service';
import { DevicesSeedService } from './devices-seed.service';
import { Device, DeviceSchema } from './device.schema';
import { TelemetryModule } from '../telemetry/telemetry.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Device.name, schema: DeviceSchema }]),
    TelemetryModule,
  ],
  controllers: [DevicesController],
  providers: [DevicesService, DevicesSeedService],
  exports: [DevicesService],
})
export class DevicesModule {}
