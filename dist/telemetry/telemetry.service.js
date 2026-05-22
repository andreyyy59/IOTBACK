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
exports.TelemetryService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const telemetry_schema_1 = require("./telemetry.schema");
const simulation_service_1 = require("./simulation.service");
let TelemetryService = class TelemetryService {
    telemetryModel;
    simulationService;
    constructor(telemetryModel, simulationService) {
        this.telemetryModel = telemetryModel;
        this.simulationService = simulationService;
    }
    async create(createTelemetryDto) {
        const createdTelemetry = new this.telemetryModel(createTelemetryDto);
        return createdTelemetry.save();
    }
    async createBulk(data) {
        const documents = data.map((item) => ({
            deviceId: item.deviceId,
            sensorId: `${item.deviceId}_${item.variable}`,
            variable: item.variable,
            value: item.value,
            timestamp: item.timestamp || new Date(),
        }));
        return this.telemetryModel.insertMany(documents);
    }
    async findAll(limit = 100) {
        return this.telemetryModel.find().sort({ timestamp: -1 }).limit(limit).exec();
    }
    async findByDevice(deviceId, limit = 100) {
        return this.telemetryModel
            .find({ deviceId })
            .sort({ timestamp: -1 })
            .limit(limit)
            .exec();
    }
    async findByDeviceAndVariable(deviceId, variable, limit = 100) {
        return this.telemetryModel
            .find({ deviceId, variable })
            .sort({ timestamp: -1 })
            .limit(limit)
            .exec();
    }
    async findBySensor(sensorId, limit = 100) {
        return this.telemetryModel
            .find({ sensorId })
            .sort({ timestamp: -1 })
            .limit(limit)
            .exec();
    }
    async findByTimeRange(deviceId, startDate, endDate) {
        return this.telemetryModel
            .find({
            deviceId,
            timestamp: { $gte: startDate, $lte: endDate },
        })
            .sort({ timestamp: 1 })
            .exec();
    }
    async getLatestByDevice(deviceId) {
        const pipeline = [
            { $match: { deviceId } },
            { $sort: { timestamp: -1 } },
            {
                $group: {
                    _id: '$variable',
                    latestValue: { $first: '$value' },
                    latestTimestamp: { $first: '$timestamp' },
                },
            },
        ];
        return this.telemetryModel.aggregate(pipeline);
    }
    async getLatestValues(deviceId) {
        const results = await this.getLatestByDevice(deviceId);
        const values = {};
        results.forEach((r) => {
            values[r._id] = r.latestValue;
        });
        return values;
    }
    async getStats(sensorId, hours = 24) {
        const startDate = new Date(Date.now() - hours * 60 * 60 * 1000);
        return this.telemetryModel.aggregate([
            { $match: { sensorId, timestamp: { $gte: startDate } } },
            {
                $group: {
                    _id: null,
                    avg: { $avg: '$value' },
                    min: { $min: '$value' },
                    max: { $max: '$value' },
                    count: { $sum: 1 },
                },
            },
        ]);
    }
    async getVariableStats(deviceId, variable, hours = 24) {
        const startDate = new Date(Date.now() - hours * 60 * 60 * 1000);
        return this.telemetryModel.aggregate([
            { $match: { deviceId, variable, timestamp: { $gte: startDate } } },
            {
                $group: {
                    _id: null,
                    avg: { $avg: '$value' },
                    min: { $min: '$value' },
                    max: { $max: '$value' },
                    count: { $sum: 1 },
                },
            },
        ]);
    }
    async getTimeSeriesData(deviceId, variable, startDate, endDate, intervalMinutes = 5) {
        return this.telemetryModel.aggregate([
            { $match: { deviceId, variable, timestamp: { $gte: startDate, $lte: endDate } } },
            { $sort: { timestamp: 1 } },
            {
                $group: {
                    _id: {
                        $toDate: {
                            $subtract: [
                                { $toLong: '$timestamp' },
                                { $mod: [{ $toLong: '$timestamp' }, intervalMinutes * 60 * 1000] },
                            ],
                        },
                    },
                    avg: { $avg: '$value' },
                    min: { $min: '$value' },
                    max: { $max: '$value' },
                    count: { $sum: 1 },
                },
            },
            { $sort: { _id: 1 } },
            { $project: { timestamp: '$_id', avg: 1, min: 1, max: 1, count: 1, _id: 0 } },
        ]);
    }
    async deleteOldData(daysOld = 30) {
        const cutoffDate = new Date(Date.now() - daysOld * 24 * 60 * 60 * 1000);
        const result = await this.telemetryModel.deleteMany({ timestamp: { $lt: cutoffDate } });
        return result.deletedCount;
    }
    mapVariableName(variable) {
        const mapping = {
            'temperatureC': 'temperature',
            'humidityPercent': 'humidity',
            'currentA': 'energyConsumption',
            'voltageV': 'voltage',
            'vibrationMmS': 'vibration',
            'smokeLevelPercent': 'smokeLevel',
        };
        return mapping[variable] || variable;
    }
    async getDevicesWithTelemetry(deviceIds) {
        const matchStage = {};
        if (deviceIds && deviceIds.length > 0) {
            matchStage.deviceId = { $in: deviceIds };
        }
        const pipeline = [
            { $match: matchStage },
            { $sort: { timestamp: -1 } },
            {
                $group: {
                    _id: '$deviceId',
                    latestTimestamp: { $first: '$timestamp' },
                    values: {
                        $push: {
                            variable: '$variable',
                            value: '$value'
                        }
                    }
                }
            }
        ];
        const results = await this.telemetryModel.aggregate(pipeline);
        return results.map(r => {
            const latestValues = {};
            const seen = new Set();
            for (const item of r.values) {
                const normalizedVar = this.mapVariableName(item.variable);
                if (!seen.has(normalizedVar)) {
                    seen.add(normalizedVar);
                    latestValues[normalizedVar] = item.value;
                }
            }
            return {
                deviceId: r._id,
                currentValues: latestValues,
                lastUpdated: r.latestTimestamp
            };
        });
    }
    async getAllDeviceLatestTelemetry() {
        const telemetryData = await this.getDevicesWithTelemetry();
        const map = new Map();
        for (const item of telemetryData) {
            map.set(item.deviceId, {
                currentValues: item.currentValues,
                lastUpdated: item.lastUpdated
            });
        }
        return map;
    }
    startSimulation() {
        const status = this.simulationService.getStatus();
        if (status.running) {
            return { status: 'running', message: 'Simulation is already running' };
        }
        this.simulationService.startSimulation();
        return { status: 'started', message: 'Simulation started successfully' };
    }
    stopSimulation() {
        const status = this.simulationService.getStatus();
        if (!status.running) {
            return { status: 'stopped', message: 'Simulation is not running' };
        }
        this.simulationService.stopSimulation();
        return { status: 'stopped', message: 'Simulation stopped successfully' };
    }
    getSimulationStatus() {
        return { active: this.simulationService.getStatus().running };
    }
};
exports.TelemetryService = TelemetryService;
exports.TelemetryService = TelemetryService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(telemetry_schema_1.Telemetry.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        simulation_service_1.SimulationService])
], TelemetryService);
//# sourceMappingURL=telemetry.service.js.map