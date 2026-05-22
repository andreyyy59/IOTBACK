import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export type DeviceDocument = Device & Document;

export enum DeviceTemplate {
  TECHNICAL_ROOM = 'Technical Room Monitor',
  LOCKER_ROOM = 'Locker Room Monitor',
  GATE_ACCESS = 'Gate Access Monitor',
  STAND = 'Stand Monitor',
  FIELD = 'Field Monitor',
}

export interface VariableDefinition {
  key: string;
  name: string;
  unit: string;
  icon: string;
  min?: number;
  max?: number;
  warningThreshold?: number;
  criticalThreshold?: number;
  isBoolean?: boolean;
  isTimestamp?: boolean;
}

export const TEMPLATE_VARIABLES: Record<DeviceTemplate, VariableDefinition[]> = {
  [DeviceTemplate.TECHNICAL_ROOM]: [
    { key: 'temperature', name: 'Temperatura', unit: '°C', icon: 'thermostat', min: 0, max: 60, warningThreshold: 35, criticalThreshold: 45 },
    { key: 'humidity', name: 'Humedad relativa', unit: '%', icon: 'water_drop', min: 0, max: 100 },
    { key: 'energyConsumption', name: 'Consumo energético', unit: 'kWh', icon: 'bolt', min: 0 },
    { key: 'voltage', name: 'Voltaje', unit: 'V', icon: 'electric_bolt', min: 0, max: 300, warningThreshold: 240, criticalThreshold: 260 },
    { key: 'vibration', name: 'Vibración', unit: 'mm/s', icon: 'vibration', min: 0, max: 50, warningThreshold: 10, criticalThreshold: 20 },
    { key: 'smokeLevel', name: 'Nivel de humo', unit: 'ppm', icon: 'smoke_free', min: 0, max: 1000, warningThreshold: 100, criticalThreshold: 500 },
  ],
  [DeviceTemplate.LOCKER_ROOM]: [
    { key: 'temperature', name: 'Temperatura', unit: '°C', icon: 'thermostat', min: 15, max: 35, warningThreshold: 28, criticalThreshold: 32 },
    { key: 'humidity', name: 'Humedad relativa', unit: '%', icon: 'water_drop', min: 0, max: 100, warningThreshold: 70, criticalThreshold: 85 },
    { key: 'co2', name: 'CO2', unit: 'ppm', icon: 'air', min: 0, max: 5000, warningThreshold: 1000, criticalThreshold: 2000 },
    { key: 'energyConsumption', name: 'Consumo energético', unit: 'kWh', icon: 'bolt', min: 0 },
    { key: 'waterFlow', name: 'Flujo de agua', unit: 'L/min', icon: 'water', min: 0, max: 100 },
    { key: 'waterLeak', name: 'Fugas de agua', unit: 'L/h', icon: 'warning', min: 0, max: 50, warningThreshold: 5, criticalThreshold: 20 },
  ],
  [DeviceTemplate.GATE_ACCESS]: [
    { key: 'occupancy', name: 'Aforo', unit: 'personas', icon: 'group', min: 0, max: 5000 },
    { key: 'doorState', name: 'Estado de la puerta', unit: '', icon: 'door_front', isBoolean: true },
    { key: 'temperature', name: 'Temperatura', unit: '°C', icon: 'thermostat', min: -10, max: 50 },
    { key: 'humidity', name: 'Humedad relativa', unit: '%', icon: 'water_drop', min: 0, max: 100 },
    { key: 'smokeLevel', name: 'Nivel de humo', unit: 'ppm', icon: 'smoke_free', min: 0, max: 1000, warningThreshold: 100, criticalThreshold: 500 },
    { key: 'timestamp', name: 'Hora', unit: '', icon: 'schedule', isTimestamp: true },
  ],
  [DeviceTemplate.STAND]: [
    { key: 'temperature', name: 'Temperatura', unit: '°C', icon: 'thermostat', min: -10, max: 50 },
    { key: 'humidity', name: 'Humedad relativa', unit: '%', icon: 'water_drop', min: 0, max: 100 },
    { key: 'co2', name: 'CO2', unit: 'ppm', icon: 'air', min: 0, max: 5000, warningThreshold: 1000, criticalThreshold: 2000 },
    { key: 'soundLevel', name: 'Nivel de sonido', unit: 'dB', icon: 'volume_up', min: 0, max: 140, warningThreshold: 85, criticalThreshold: 100 },
    { key: 'occupancy', name: 'Aforo', unit: 'personas', icon: 'group', min: 0 },
    { key: 'luminosity', name: 'Luminosidad', unit: 'lux', icon: 'light_mode', min: 0, max: 100000 },
  ],
  [DeviceTemplate.FIELD]: [
    { key: 'groundTemperature', name: 'Temperatura del suelo', unit: '°C', icon: 'terrain', min: -5, max: 60 },
    { key: 'groundHumidity', name: 'Humedad del suelo', unit: '%', icon: 'grass', min: 0, max: 100 },
    { key: 'grassHumidity', name: 'Humedad del césped', unit: '%', icon: 'eco', min: 0, max: 100 },
    { key: 'luminosity', name: 'Luminosidad', unit: 'lux', icon: 'light_mode', min: 0, max: 100000 },
    { key: 'windSpeed', name: 'Velocidad del viento', unit: 'km/h', icon: 'air', min: 0, max: 200 },
    { key: 'rainLevel', name: 'Nivel de lluvia', unit: 'mm', icon: 'grain', min: 0, max: 100, warningThreshold: 10, criticalThreshold: 50 },
    { key: 'co2', name: 'CO2', unit: 'ppm', icon: 'air', min: 0, max: 5000 },
  ],
};

@Schema({ timestamps: true })
export class Device {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true })
  deviceId: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Template', required: true })
  template: MongooseSchema.Types.ObjectId | any;

  @Prop({ default: 'online' })
  status: string;

  @Prop()
  location: string;

  @Prop({ type: [String] })
  zones: string[];

  @Prop({ type: Object })
  currentValues: Record<string, number | boolean | string>;

  @Prop()
  lastConnected: Date;

  @Prop()
  lastUpdated: Date;
}

export const DeviceSchema = SchemaFactory.createForClass(Device);
