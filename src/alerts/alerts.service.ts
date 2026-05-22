import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Alert, AlertDocument } from './alert.schema';

@Injectable()
export class AlertsService {
  constructor(
    @InjectModel(Alert.name) private alertModel: Model<AlertDocument>,
  ) {}

  async create(createAlertDto: any): Promise<Alert> {
    const createdAlert = new this.alertModel(createAlertDto);
    return createdAlert.save();
  }

  async findAll(status?: string): Promise<Alert[]> {
    const query = status ? { status } : {};
    return this.alertModel.find(query).sort({ triggeredAt: -1 }).exec();
  }

  async findByDevice(deviceId: string): Promise<Alert[]> {
    return this.alertModel.find({ deviceId }).sort({ triggeredAt: -1 }).exec();
  }

  async findBySeverity(severity: string): Promise<Alert[]> {
    return this.alertModel.find({ severity, status: 'active' }).exec();
  }

  async acknowledge(id: string): Promise<Alert | null> {
    return this.alertModel
      .findByIdAndUpdate(
        id,
        { status: 'acknowledged', acknowledgedAt: new Date() },
        { new: true },
      )
      .exec();
  }

  async getCounts(): Promise<any> {
    const total = await this.alertModel.countDocuments({ status: 'active' });
    const critical = await this.alertModel.countDocuments({ severity: 'critical', status: 'active' });
    const warning = await this.alertModel.countDocuments({ severity: 'warning', status: 'active' });
    const info = await this.alertModel.countDocuments({ severity: 'info', status: 'active' });
    return { total, critical, warning, info };
  }
}
