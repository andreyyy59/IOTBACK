import { Model } from 'mongoose';
import { Sensor, SensorDocument } from './sensor.schema';
export declare class SensorsService {
    private sensorModel;
    constructor(sensorModel: Model<SensorDocument>);
    create(createSensorDto: any): Promise<Sensor>;
    findAll(): Promise<Sensor[]>;
    findOne(id: string): Promise<Sensor>;
    findByDevice(deviceId: string): Promise<Sensor[]>;
    update(id: string, updateSensorDto: any): Promise<Sensor>;
    delete(id: string): Promise<void>;
}
