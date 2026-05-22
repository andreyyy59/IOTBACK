import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export type WidgetDocument = Widget & Document;

@Schema({ timestamps: true })
export class Widget {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true, enum: ['line', 'bar', 'doughnut', 'radar', 'gauge'] })
  chartType: string;

  @Prop({ required: true })
  deviceId: string;

  @Prop({ required: true })
  variable: string;

  @Prop({ default: 24 })
  hoursRange: number;

  @Prop({ default: 0 })
  order: number;

  @Prop({ default: 'half', enum: ['full', 'half', 'third'] })
  size: string;

  @Prop({ type: Object, default: {} })
  config: Record<string, any>;
}

export const WidgetSchema = SchemaFactory.createForClass(Widget);
