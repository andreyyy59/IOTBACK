import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type SensorDocument = Sensor & Document;

@Schema({ timestamps: true })
export class Sensor {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  sensorId: string;

  @Prop({ required: true })
  type: string;

  @Prop({ required: true })
  unit: string;

  @Prop()
  deviceId: string;

  @Prop({ default: 'active' })
  status: string;

  @Prop()
  minValue: number;

  @Prop()
  maxValue: number;
}

export const SensorSchema = SchemaFactory.createForClass(Sensor);
