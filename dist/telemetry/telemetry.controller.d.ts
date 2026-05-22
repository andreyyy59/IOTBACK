import { TelemetryService } from './telemetry.service';
export declare class TelemetryController {
    private readonly telemetryService;
    constructor(telemetryService: TelemetryService);
    create(createTelemetryDto: any): Promise<import("./telemetry.schema").Telemetry>;
    createBulk(data: {
        deviceId: string;
        variable: string;
        value: number | boolean | string;
        timestamp?: Date;
    }[]): Promise<import("./telemetry.schema").Telemetry[]>;
    createFromDevice(deviceId: string, values: Record<string, number | boolean | string>): Promise<import("./telemetry.schema").Telemetry[]>;
    findAll(limit?: string): Promise<import("./telemetry.schema").Telemetry[]>;
    findByDevice(deviceId: string, limit?: string): Promise<import("./telemetry.schema").Telemetry[]>;
    findByDeviceAndVariable(deviceId: string, variable: string, limit?: string): Promise<import("./telemetry.schema").Telemetry[]>;
    getLatestByDevice(deviceId: string): Promise<any[]>;
    getLatestValues(deviceId: string): Promise<Record<string, any>>;
    getVariableStats(deviceId: string, variable: string, hours?: string): Promise<any>;
    getTimeSeriesData(deviceId: string, variable: string, start: string, end: string, interval?: string): Promise<any[]>;
    findBySensor(sensorId: string, limit?: string): Promise<import("./telemetry.schema").Telemetry[]>;
    findByTimeRange(deviceId: string, start: string, end: string): Promise<import("./telemetry.schema").Telemetry[]>;
    getStats(sensorId: string, hours?: string): Promise<any>;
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
