import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TemplateDocument = Template & Document;

export class VariableDefinition {
  key: string;
  name: string;
  unit: string;
  icon: string;
  minSimulation?: number;
  maxSimulation?: number;
}

@Schema({ timestamps: true })
export class Template {
  @Prop({ required: true, unique: true })
  name: string;

  @Prop()
  description: string;

  @Prop({ type: Array, default: [] })
  variables: VariableDefinition[];
}

export const TemplateSchema = SchemaFactory.createForClass(Template);
