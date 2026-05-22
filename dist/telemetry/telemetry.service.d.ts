import { Model } from 'mongoose';
import { Telemetry, TelemetryDocument } from './telemetry.schema';
import { SimulationService } from './simulation.service';
export declare class TelemetryService {
    private telemetryModel;
    private simulationService;
    constructor(telemetryModel: Model<TelemetryDocument>, simulationService: SimulationService);
    create(createTelemetryDto: any): Promise<Telemetry>;
    createBulk(data: {
        deviceId: string;
        variable: string;
        value: number | boolean | string;
        timestamp?: Date;
    }[]): Promise<Telemetry[]>;
    findAll(limit?: number): Promise<Telemetry[]>;
    findByDevice(deviceId: string, limit?: number): Promise<Telemetry[]>;
    findByDeviceAndVariable(deviceId: string, variable: string, limit?: number): Promise<Telemetry[]>;
    findBySensor(sensorId: string, limit?: number): Promise<Telemetry[]>;
    findByTimeRange(deviceId: string, startDate: Date, endDate: Date): Promise<Telemetry[]>;
    getLatestByDevice(deviceId: string): Promise<any[]>;
    getLatestValues(deviceId: string): Promise<Record<string, any>>;
    getStats(sensorId: string, hours?: number): Promise<any>;
    getVariableStats(deviceId: string, variable: string, hours?: number): Promise<any>;
    getTimeSeriesData(deviceId: string, variable: string, startDate: Date, endDate: Date, intervalMinutes?: number): Promise<any[]>;
    deleteOldData(daysOld?: number): Promise<number>;
    mapVariableName(variable: string): string;
    getDevicesWithTelemetry(deviceIds?: string[]): Promise<{
        deviceId: string;
        currentValues: Record<string, any>;
        lastUpdated: Date;
    }[]>;
    getAllDeviceLatestTelemetry(): Promise<Map<string, {
        currentValues: Record<string, any>;
        lastUpdated: Date;
    }>>;
    startSimulation(): {
        status: string;
        message: string;
    };
    stopSimulation(): {
        status: string;
        message: string;
    };
    getSimulationStatus(): {
        active: boolean;
    };
}
