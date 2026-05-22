import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';

export type TelemetryDocument = Telemetry & Document;

@Schema({ timestamps: true })
export class Telemetry {
  @Prop({ required: true })
  deviceId: string;

  @Prop({ required: true })
  sensorId: string;

  @Prop({ required: true })
  variable: string;

  @Prop({ type: mongoose.Schema.Types.Mixed, required: true })
  value: number | boolean | string;

  @Prop({ required: true })
  timestamp: Date;

  @Prop()
  location?: string;
}

export const TelemetrySchema = SchemaFactory.createForClass(Telemetry);
TelemetrySchema.index({ deviceId: 1, timestamp: -1 });
TelemetrySchema.index({ deviceId: 1, variable: 1, timestamp: -1 });
TelemetrySchema.index({ sensorId: 1, timestamp: -1 });

// Use the same collection name as telemetry_sender.py
TelemetrySchema.set('collection', 'teletubies');
