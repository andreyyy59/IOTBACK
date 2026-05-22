import { Model } from 'mongoose';
import { DeviceDocument } from '../devices/device.schema';
import { TelemetryDocument } from './telemetry.schema';
export declare class SimulationService {
    private deviceModel;
    private telemetryModel;
    private readonly logger;
    private simulationInterval;
    private isRunning;
    constructor(deviceModel: Model<DeviceDocument>, telemetryModel: Model<TelemetryDocument>);
    startSimulation(): void;
    stopSimulation(): void;
    getStatus(): {
        running: boolean;
        intervalMs: number;
    };
    private runSimulationCycle;
}
