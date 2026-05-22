import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Device, DeviceDocument, DeviceTemplate, TEMPLATE_VARIABLES, VariableDefinition } from './device.schema';

@Injectable()
export class DevicesService {
  constructor(
    @InjectModel(Device.name) private deviceModel: Model<DeviceDocument>,
  ) {}

  async create(createDeviceDto: any): Promise<Device> {
    const createdDevice = new this.deviceModel(createDeviceDto);
    return createdDevice.save();
  }

  async findAll(): Promise<Device[]> {
    return this.deviceModel.find().populate('template').lean().exec() as Promise<Device[]>;
  }

  async findOne(id: string): Promise<Device> {
    const device = await this.deviceModel.findById(id).populate('template').exec();
    if (!device) {
      throw new NotFoundException(`Device with ID ${id} not found`);
    }
    return device;
  }

  async findByDeviceId(deviceId: string): Promise<Device> {
    const device = await this.deviceModel.findOne({ deviceId }).populate('template').exec();
    if (!device) {
      throw new NotFoundException(`Device with deviceId ${deviceId} not found`);
    }
    return device;
  }

  async update(id: string, updateDeviceDto: any): Promise<Device> {
    const device = await this.deviceModel
      .findByIdAndUpdate(id, updateDeviceDto, { new: true })
      .exec();
    if (!device) {
      throw new NotFoundException(`Device with ID ${id} not found`);
    }
    return device;
  }

  async updateValues(deviceId: string, values: Record<string, any>): Promise<Device> {
    const device = await this.deviceModel
      .findOneAndUpdate(
        { deviceId },
        { currentValues: values, lastUpdated: new Date() },
        { new: true },
      )
      .exec();
    if (!device) {
      throw new NotFoundException(`Device with deviceId ${deviceId} not found`);
    }
    return device;
  }

  async delete(id: string): Promise<void> {
    const result = await this.deviceModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`Device with ID ${id} not found`);
    }
  }

  async findByStatus(status: string): Promise<Device[]> {
    return this.deviceModel.find({ status }).exec();
  }

  async findByZone(zone: string): Promise<Device[]> {
    return this.deviceModel.find({ zones: zone }).exec();
  }

  async findByTemplate(template: DeviceTemplate): Promise<Device[]> {
    return this.deviceModel.find({ template }).exec();
  }

  async findByLocation(location: string): Promise<Device[]> {
    return this.deviceModel.find({ location }).exec();
  }

  getVariablesForTemplate(template: DeviceTemplate): VariableDefinition[] {
    return TEMPLATE_VARIABLES[template] || [];
  }

  getAllTemplates(): { template: DeviceTemplate; variables: VariableDefinition[] }[] {
    return Object.keys(DeviceTemplate).map((key) => ({
      template: DeviceTemplate[key as keyof typeof DeviceTemplate],
      variables: TEMPLATE_VARIABLES[DeviceTemplate[key as keyof typeof DeviceTemplate]],
    }));
  }

  async updateStatus(deviceId: string, status: string): Promise<Device> {
    const device = await this.deviceModel
      .findOneAndUpdate(
        { deviceId },
        { status, lastConnected: new Date() },
        { new: true },
      )
      .exec();
    if (!device) {
      throw new NotFoundException(`Device with deviceId ${deviceId} not found`);
    }
    return device;
  }
}
