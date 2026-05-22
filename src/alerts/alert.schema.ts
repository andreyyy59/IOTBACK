import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type AlertDocument = Alert & Document;

@Schema({ timestamps: true })
export class Alert {
  @Prop({ required: true })
  alertId: string;

  @Prop({ required: true })
  deviceId: string;

  @Prop({ required: true })
  sensorId: string;

  @Prop({ required: true })
  type: string;

  @Prop({ required: true })
  severity: 'info' | 'warning' | 'critical';

  @Prop({ required: true })
  message: string;

  @Prop()
  value: number;

  @Prop()
  threshold: number;

  @Prop({ default: 'active' })
  status: string;

  @Prop({ default: Date.now })
  triggeredAt: Date;

  @Prop()
  acknowledgedAt?: Date;
}

export const AlertSchema = SchemaFactory.createForClass(Alert);
AlertSchema.index({ deviceId: 1, status: 1 });
AlertSchema.index({ severity: 1, status: 1 });
