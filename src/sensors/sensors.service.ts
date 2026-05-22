import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Sensor, SensorDocument } from './sensor.schema';

@Injectable()
export class SensorsService {
  constructor(
    @InjectModel(Sensor.name) private sensorModel: Model<SensorDocument>,
  ) {}

  async create(createSensorDto: any): Promise<Sensor> {
    const createdSensor = new this.sensorModel(createSensorDto);
    return createdSensor.save();
  }

  async findAll(): Promise<Sensor[]> {
    return this.sensorModel.find().exec();
  }

  async findOne(id: string): Promise<Sensor> {
    const sensor = await this.sensorModel.findById(id).exec();
    if (!sensor) {
      throw new NotFoundException(`Sensor with ID ${id} not found`);
    }
    return sensor;
  }

  async findByDevice(deviceId: string): Promise<Sensor[]> {
    return this.sensorModel.find({ deviceId }).exec();
  }

  async update(id: string, updateSensorDto: any): Promise<Sensor> {
    const sensor = await this.sensorModel
      .findByIdAndUpdate(id, updateSensorDto, { new: true })
      .exec();
    if (!sensor) {
      throw new NotFoundException(`Sensor with ID ${id} not found`);
    }
    return sensor;
  }

  async delete(id: string): Promise<void> {
    const result = await this.sensorModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`Sensor with ID ${id} not found`);
    }
  }
}
