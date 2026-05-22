"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DevicesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const device_schema_1 = require("./device.schema");
let DevicesService = class DevicesService {
    deviceModel;
    constructor(deviceModel) {
        this.deviceModel = deviceModel;
    }
    async create(createDeviceDto) {
        const createdDevice = new this.deviceModel(createDeviceDto);
        return createdDevice.save();
    }
    async findAll() {
        return this.deviceModel.find().populate('template').lean().exec();
    }
    async findOne(id) {
        const device = await this.deviceModel.findById(id).populate('template').exec();
        if (!device) {
            throw new common_1.NotFoundException(`Device with ID ${id} not found`);
        }
        return device;
    }
    async findByDeviceId(deviceId) {
        const device = await this.deviceModel.findOne({ deviceId }).populate('template').exec();
        if (!device) {
            throw new common_1.NotFoundException(`Device with deviceId ${deviceId} not found`);
        }
        return device;
    }
    async update(id, updateDeviceDto) {
        const device = await this.deviceModel
            .findByIdAndUpdate(id, updateDeviceDto, { new: true })
            .exec();
        if (!device) {
            throw new common_1.NotFoundException(`Device with ID ${id} not found`);
        }
        return device;
    }
    async updateValues(deviceId, values) {
        const device = await this.deviceModel
            .findOneAndUpdate({ deviceId }, { currentValues: values, lastUpdated: new Date() }, { new: true })
            .exec();
        if (!device) {
            throw new common_1.NotFoundException(`Device with deviceId ${deviceId} not found`);
        }
        return device;
    }
    async delete(id) {
        const result = await this.deviceModel.findByIdAndDelete(id).exec();
        if (!result) {
            throw new common_1.NotFoundException(`Device with ID ${id} not found`);
        }
    }
    async findByStatus(status) {
        return this.deviceModel.find({ status }).exec();
    }
    async findByZone(zone) {
        return this.deviceModel.find({ zones: zone }).exec();
    }
    async findByTemplate(template) {
        return this.deviceModel.find({ template }).exec();
    }
    async findByLocation(location) {
        return this.deviceModel.find({ location }).exec();
    }
    getVariablesForTemplate(template) {
        return device_schema_1.TEMPLATE_VARIABLES[template] || [];
    }
    getAllTemplates() {
        return Object.keys(device_schema_1.DeviceTemplate).map((key) => ({
            template: device_schema_1.DeviceTemplate[key],
            variables: device_schema_1.TEMPLATE_VARIABLES[device_schema_1.DeviceTemplate[key]],
        }));
    }
    async updateStatus(deviceId, status) {
        const device = await this.deviceModel
            .findOneAndUpdate({ deviceId }, { status, lastConnected: new Date() }, { new: true })
            .exec();
        if (!device) {
            throw new common_1.NotFoundException(`Device with deviceId ${deviceId} not found`);
        }
        return device;
    }
};
exports.DevicesService = DevicesService;
exports.DevicesService = DevicesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(device_schema_1.Device.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], DevicesService);
//# sourceMappingURL=devices.service.js.map