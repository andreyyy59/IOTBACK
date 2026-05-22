import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SeedService } from './seed.service';
import { Device, DeviceSchema } from '../devices/device.schema';
import { Sensor, SensorSchema } from '../sensors/sensor.schema';
import { Telemetry, TelemetrySchema } from '../telemetry/telemetry.schema';
import { Alert, AlertSchema } from '../alerts/alert.schema';
import { User, UserSchema } from '../users/schemas/user.schema';
import { Template, TemplateSchema } from '../templates/template.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Device.name, schema: DeviceSchema },
      { name: Sensor.name, schema: SensorSchema },
      { name: Telemetry.name, schema: TelemetrySchema },
      { name: Alert.name, schema: AlertSchema },
      { name: User.name, schema: UserSchema },
      { name: Template.name, schema: TemplateSchema },
    ]),
  ],
  providers: [SeedService],
})
export class SeedModule {}
