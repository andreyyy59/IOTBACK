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
exports.SensorsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const sensor_schema_1 = require("./sensor.schema");
let SensorsService = class SensorsService {
    sensorModel;
    constructor(sensorModel) {
        this.sensorModel = sensorModel;
    }
    async create(createSensorDto) {
        const createdSensor = new this.sensorModel(createSensorDto);
        return createdSensor.save();
    }
    async findAll() {
        return this.sensorModel.find().exec();
    }
    async findOne(id) {
        const sensor = await this.sensorModel.findById(id).exec();
        if (!sensor) {
            throw new common_1.NotFoundException(`Sensor with ID ${id} not found`);
        }
        return sensor;
    }
    async findByDevice(deviceId) {
        return this.sensorModel.find({ deviceId }).exec();
    }
    async update(id, updateSensorDto) {
        const sensor = await this.sensorModel
            .findByIdAndUpdate(id, updateSensorDto, { new: true })
            .exec();
        if (!sensor) {
            throw new common_1.NotFoundException(`Sensor with ID ${id} not found`);
        }
        return sensor;
    }
    async delete(id) {
        const result = await this.sensorModel.findByIdAndDelete(id).exec();
        if (!result) {
            throw new common_1.NotFoundException(`Sensor with ID ${id} not found`);
        }
    }
};
exports.SensorsService = SensorsService;
exports.SensorsService = SensorsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(sensor_schema_1.Sensor.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], SensorsService);
//# sourceMappingURL=sensors.service.js.map