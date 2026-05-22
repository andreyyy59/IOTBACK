import { SensorsService } from './sensors.service';
export declare class SensorsController {
    private readonly sensorsService;
    constructor(sensorsService: SensorsService);
    create(createSensorDto: any): Promise<import("./sensor.schema").Sensor>;
    findAll(): Promise<import("./sensor.schema").Sensor[]>;
    findOne(id: string): Promise<import("./sensor.schema").Sensor>;
    findByDevice(deviceId: string): Promise<import("./sensor.schema").Sensor[]>;
    update(id: string, updateSensorDto: any): Promise<import("./sensor.schema").Sensor>;
    delete(id: string): Promise<void>;
}
