import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Telemetry, TelemetryDocument } from './telemetry.schema';
import { SimulationService } from './simulation.service';

@Injectable()
export class TelemetryService {
  constructor(
    @InjectModel(Telemetry.name) private telemetryModel: Model<TelemetryDocument>,
    private simulationService: SimulationService,
  ) {}

  async create(createTelemetryDto: any): Promise<Telemetry> {
    const createdTelemetry = new this.telemetryModel(createTelemetryDto);
    return createdTelemetry.save();
  }

  async createBulk(data: { deviceId: string; variable: string; value: number | boolean | string; timestamp?: Date }[]): Promise<Telemetry[]> {
    const documents = data.map((item) => ({
      deviceId: item.deviceId,
      sensorId: `${item.deviceId}_${item.variable}`,
      variable: item.variable,
      value: item.value,
      timestamp: item.timestamp || new Date(),
    }));
    return this.telemetryModel.insertMany(documents);
  }

  async findAll(limit = 100): Promise<Telemetry[]> {
    return this.telemetryModel.find().sort({ timestamp: -1 }).limit(limit).exec();
  }

  async findByDevice(deviceId: string, limit = 100): Promise<Telemetry[]> {
    return this.telemetryModel
      .find({ deviceId })
      .sort({ timestamp: -1 })
      .limit(limit)
      .exec();
  }

  async findByDeviceAndVariable(deviceId: string, variable: string, limit = 100): Promise<Telemetry[]> {
    return this.telemetryModel
      .find({ deviceId, variable })
      .sort({ timestamp: -1 })
      .limit(limit)
      .exec();
  }

  async findBySensor(sensorId: string, limit = 100): Promise<Telemetry[]> {
    return this.telemetryModel
      .find({ sensorId })
      .sort({ timestamp: -1 })
      .limit(limit)
      .exec();
  }

  async findByTimeRange(deviceId: string, startDate: Date, endDate: Date): Promise<Telemetry[]> {
    return this.telemetryModel
      .find({
        deviceId,
        timestamp: { $gte: startDate, $lte: endDate },
      })
      .sort({ timestamp: 1 })
      .exec();
  }

  async getLatestByDevice(deviceId: string): Promise<any[]> {
    const pipeline: any[] = [
      { $match: { deviceId } },
      { $sort: { timestamp: -1 } },
      {
        $group: {
          _id: '$variable',
          latestValue: { $first: '$value' },
          latestTimestamp: { $first: '$timestamp' },
        },
      },
    ];
    return this.telemetryModel.aggregate(pipeline);
  }

  async getLatestValues(deviceId: string): Promise<Record<string, any>> {
    const results = await this.getLatestByDevice(deviceId);
    const values: Record<string, any> = {};
    results.forEach((r) => {
      values[r._id] = r.latestValue;
    });
    return values;
  }

  async getStats(sensorId: string, hours = 24): Promise<any> {
    const startDate = new Date(Date.now() - hours * 60 * 60 * 1000);
    return this.telemetryModel.aggregate([
      { $match: { sensorId, timestamp: { $gte: startDate } } },
      {
        $group: {
          _id: null,
          avg: { $avg: '$value' },
          min: { $min: '$value' },
          max: { $max: '$value' },
          count: { $sum: 1 },
        },
      },
    ]);
  }

  async getVariableStats(deviceId: string, variable: string, hours = 24): Promise<any> {
    const startDate = new Date(Date.now() - hours * 60 * 60 * 1000);
    return this.telemetryModel.aggregate([
      { $match: { deviceId, variable, timestamp: { $gte: startDate } } },
      {
        $group: {
          _id: null,
          avg: { $avg: '$value' },
          min: { $min: '$value' },
          max: { $max: '$value' },
          count: { $sum: 1 },
        },
      },
    ]);
  }

  async getTimeSeriesData(
    deviceId: string,
    variable: string,
    startDate: Date,
    endDate: Date,
    intervalMinutes = 5,
  ): Promise<any[]> {
    return this.telemetryModel.aggregate([
      { $match: { deviceId, variable, timestamp: { $gte: startDate, $lte: endDate } } },
      { $sort: { timestamp: 1 } },
      {
        $group: {
          _id: {
            $toDate: {
              $subtract: [
                { $toLong: '$timestamp' },
                { $mod: [{ $toLong: '$timestamp' }, intervalMinutes * 60 * 1000] },
              ],
            },
          },
          avg: { $avg: '$value' },
          min: { $min: '$value' },
          max: { $max: '$value' },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
      { $project: { timestamp: '$_id', avg: 1, min: 1, max: 1, count: 1, _id: 0 } },
    ]);
  }

  async deleteOldData(daysOld = 30): Promise<number> {
    const cutoffDate = new Date(Date.now() - daysOld * 24 * 60 * 60 * 1000);
    const result = await this.telemetryModel.deleteMany({ timestamp: { $lt: cutoffDate } });
    return result.deletedCount;
  }

  // Map telemetry variable names to dashboard format
  mapVariableName(variable: string): string {
    const mapping: Record<string, string> = {
      'temperatureC': 'temperature',
      'humidityPercent': 'humidity',
      'currentA': 'energyConsumption',
      'voltageV': 'voltage',
      'vibrationMmS': 'vibration',
      'smokeLevelPercent': 'smokeLevel',
    };
    return mapping[variable] || variable;
  }

  async getDevicesWithTelemetry(deviceIds?: string[]): Promise<{ deviceId: string; currentValues: Record<string, any>; lastUpdated: Date }[]> {
    const matchStage: any = {};
    if (deviceIds && deviceIds.length > 0) {
      matchStage.deviceId = { $in: deviceIds };
    }

    const pipeline: any[] = [
      { $match: matchStage },
      { $sort: { timestamp: -1 } },
      {
        $group: {
          _id: '$deviceId',
          latestTimestamp: { $first: '$timestamp' },
          values: {
            $push: {
              variable: '$variable',
              value: '$value'
            }
          }
        }
      }
    ];

    const results = await this.telemetryModel.aggregate(pipeline);

    // Get only the latest value for each variable per device
    return results.map(r => {
      const latestValues: Record<string, any> = {};
      const seen = new Set<string>();

      // Group by variable and take the first (most recent) one
      for (const item of r.values) {
        const normalizedVar = this.mapVariableName(item.variable);
        if (!seen.has(normalizedVar)) {
          seen.add(normalizedVar);
          latestValues[normalizedVar] = item.value;
        }
      }

      return {
        deviceId: r._id,
        currentValues: latestValues,
        lastUpdated: r.latestTimestamp
      };
    });
  }

  async getAllDeviceLatestTelemetry(): Promise<Map<string, { currentValues: Record<string, any>; lastUpdated: Date }>> {
    const telemetryData = await this.getDevicesWithTelemetry();
    const map = new Map<string, { currentValues: Record<string, any>; lastUpdated: Date }>();

    for (const item of telemetryData) {
      map.set(item.deviceId, {
        currentValues: item.currentValues,
        lastUpdated: item.lastUpdated
      });
    }

    return map;
  }

  startSimulation(): { status: string; message: string } {
    const status = this.simulationService.getStatus();
    if (status.running) {
      return { status: 'running', message: 'Simulation is already running' };
    }
    
    this.simulationService.startSimulation();
    return { status: 'started', message: 'Simulation started successfully' };
  }

  stopSimulation(): { status: string; message: string } {
    const status = this.simulationService.getStatus();
    if (!status.running) {
      return { status: 'stopped', message: 'Simulation is not running' };
    }

    this.simulationService.stopSimulation();
    return { status: 'stopped', message: 'Simulation stopped successfully' };
  }

  getSimulationStatus(): { active: boolean } {
    return { active: this.simulationService.getStatus().running };
  }
}
