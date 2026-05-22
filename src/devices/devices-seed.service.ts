import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Device, DeviceDocument, DeviceTemplate } from './device.schema';

export interface StadiumDevice {
  deviceId: string;
  name: string;
  template: DeviceTemplate;
  location: string;
  zones: string[];
}

@Injectable()
export class DevicesSeedService implements OnModuleInit {
  constructor(
    @InjectModel(Device.name) private deviceModel: Model<DeviceDocument>,
  ) {}

  async onModuleInit() {
    await this.seedDevices();
  }

  async seedDevices(): Promise<void> {
    const existingCount = await this.deviceModel.countDocuments();
    if (existingCount > 0) {
      return;
    }

    const devices: StadiumDevice[] = [
      {
        deviceId: 'TECH-001',
        name: 'Cuarto Técnico',
        template: DeviceTemplate.TECHNICAL_ROOM,
        location: 'Cuarto Técnico',
        zones: ['Infraestructura'],
      },
      {
        deviceId: 'LOCK-VIS-001',
        name: 'Camerino Visitante',
        template: DeviceTemplate.LOCKER_ROOM,
        location: 'Camerinos',
        zones: ['Camerinos'],
      },
      {
        deviceId: 'LOCK-LOC-001',
        name: 'Camerino Local',
        template: DeviceTemplate.LOCKER_ROOM,
        location: 'Camerinos',
        zones: ['Camerinos'],
      },
      {
        deviceId: 'GATE-EAST-001',
        name: 'Acceso Oriental',
        template: DeviceTemplate.GATE_ACCESS,
        location: 'Acceso Oriental',
        zones: ['Accesos', 'Oriental'],
      },
      {
        deviceId: 'GATE-WEST-001',
        name: 'Acceso Occidental',
        template: DeviceTemplate.GATE_ACCESS,
        location: 'Acceso Occidental',
        zones: ['Accesos', 'Occidental'],
      },
      {
        deviceId: 'STAND-N-LOW-001',
        name: 'Norte Baja',
        template: DeviceTemplate.STAND,
        location: 'Tribuna Norte Baja',
        zones: ['Tribunas', 'Norte', 'Baja'],
      },
      {
        deviceId: 'STAND-N-HIGH-001',
        name: 'Norte Alta',
        template: DeviceTemplate.STAND,
        location: 'Tribuna Norte Alta',
        zones: ['Tribunas', 'Norte', 'Alta'],
      },
      {
        deviceId: 'STAND-E-001',
        name: 'Oriental',
        template: DeviceTemplate.STAND,
        location: 'Tribuna Oriental',
        zones: ['Tribunas', 'Oriental'],
      },
      {
        deviceId: 'STAND-W-LOW-001',
        name: 'Occidental Baja',
        template: DeviceTemplate.STAND,
        location: 'Tribuna Occidental Baja',
        zones: ['Tribunas', 'Occidental', 'Baja'],
      },
      {
        deviceId: 'STAND-W-HIGH-001',
        name: 'Occidental Alta',
        template: DeviceTemplate.STAND,
        location: 'Tribuna Occidental Alta',
        zones: ['Tribunas', 'Occidental', 'Alta'],
      },
      {
        deviceId: 'STAND-S-LOW-001',
        name: 'Sur Baja',
        template: DeviceTemplate.STAND,
        location: 'Tribuna Sur Baja',
        zones: ['Tribunas', 'Sur', 'Baja'],
      },
      {
        deviceId: 'STAND-S-HIGH-001',
        name: 'Sur Alta',
        template: DeviceTemplate.STAND,
        location: 'Tribuna Sur Alta',
        zones: ['Tribunas', 'Sur', 'Alta'],
      },
      {
        deviceId: 'FIELD-001',
        name: 'Cancha',
        template: DeviceTemplate.FIELD,
        location: 'Campo de Juego',
        zones: ['Campo'],
      },
    ];

    const currentValues = this.getDefaultValues();
    const devicesWithValues = devices.map((d) => ({
      ...d,
      currentValues,
      status: 'online',
      lastConnected: new Date(),
      lastUpdated: new Date(),
    }));

    await this.deviceModel.insertMany(devicesWithValues);
  }

  private getDefaultValues() {
    const hour = new Date().getHours();
    const isNight = hour >= 0 && hour <= 5;
    const eventHours = [10, 11, 15, 16, 17, 18, 19, 20, 21];
    const hasEvent = eventHours.includes(hour);

    const rand = (min: number, max: number) => Math.round((Math.random() * (max - min) + min) * 100) / 100;

    return {
      temperature: hasEvent ? rand(28, 36) : rand(20, 26),
      humidity: rand(40, 65),
      co2: hasEvent ? rand(800, 2000) : rand(400, 600),
      energyConsumption: rand(0.5, 10),
      voltage: rand(215, 230),
      vibration: rand(0.3, 3),
      smokeLevel: rand(0, 5),
      occupancy: hasEvent ? rand(100, 3000) : rand(0, 50),
      doorState: hasEvent ? true : Math.random() > 0.7,
      waterFlow: hasEvent ? rand(5, 20) : rand(0, 2),
      waterLeak: rand(0, 2),
      soundLevel: hasEvent ? rand(80, 110) : rand(30, 55),
      luminosity: isNight ? rand(10, 100) : rand(500, 50000),
      groundTemperature: rand(18, 32),
      groundHumidity: rand(35, 60),
      grassHumidity: rand(30, 55),
      windSpeed: rand(0, 12),
      rainLevel: Math.random() > 0.8 ? rand(1, 6) : 0,
    };
  }
}
