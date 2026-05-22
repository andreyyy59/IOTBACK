import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Device, DeviceDocument } from '../devices/device.schema';
import { Telemetry, TelemetryDocument } from './telemetry.schema';
import { Template } from '../templates/template.schema';

@Injectable()
export class SimulationService {
  private readonly logger = new Logger(SimulationService.name);
  private simulationInterval: NodeJS.Timeout | null = null;
  private isRunning = false;

  constructor(
    @InjectModel(Device.name) private deviceModel: Model<DeviceDocument>,
    @InjectModel(Telemetry.name) private telemetryModel: Model<TelemetryDocument>,
  ) {}

  startSimulation() {
    if (this.isRunning) {
      this.logger.warn('La simulación ya está en ejecución.');
      return;
    }
    this.isRunning = true;
    this.logger.log('Iniciando simulador dinámico de telemetría...');

    // Simulamos cada 5 segundos
    this.simulationInterval = setInterval(() => this.runSimulationCycle(), 5000);
  }

  stopSimulation() {
    if (!this.isRunning) return;
    this.isRunning = false;
    if (this.simulationInterval) {
      clearInterval(this.simulationInterval);
      this.simulationInterval = null;
    }
    this.logger.log('Simulador dinámico detenido.');
  }

  getStatus() {
    return {
      running: this.isRunning,
      intervalMs: 5000,
    };
  }

  private async runSimulationCycle() {
    try {
      // Obtener dispositivos activos y popular su plantilla
      const devices = await this.deviceModel.find({ status: 'online' }).populate('template');
      if (!devices || devices.length === 0) return;

      const now = new Date();
      const telemetryDocs: any[] = [];

      for (const device of devices) {
        const template = device.template as any as Template;
        if (!template || !template.variables) continue;

        const currentValues: Record<string, any> = {};

        for (const variable of template.variables) {
          // Generar valor aleatorio entre minSimulation y maxSimulation
          const min = variable.minSimulation !== undefined ? variable.minSimulation : 0;
          const max = variable.maxSimulation !== undefined ? variable.maxSimulation : 100;
          
          let value: number | boolean = 0;
          
          // Si es boolean o se llama doorState
          if (variable.key === 'doorState' || (variable as any).isBoolean) {
            value = Math.random() > 0.5;
          } else {
            value = Math.round((Math.random() * (max - min) + min) * 100) / 100;
          }

          currentValues[variable.key] = value;

          telemetryDocs.push({
            deviceId: device.deviceId,
            sensorId: `${device.deviceId}_${variable.key}`,
            variable: variable.key,
            value: value,
            timestamp: now,
            location: device.location,
          });
        }

        // Actualizar valores actuales en el dispositivo
        device.currentValues = currentValues;
        device.lastUpdated = now;
        await device.save();
      }

      // Insertar en MongoDB
      if (telemetryDocs.length > 0) {
        await this.telemetryModel.insertMany(telemetryDocs);
        this.logger.debug(`Se enviaron ${telemetryDocs.length} datos de telemetría para ${devices.length} dispositivos.`);
      }

    } catch (error) {
      this.logger.error('Error durante el ciclo de simulación:', error);
    }
  }
}
