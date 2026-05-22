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
var SimulationService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SimulationService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const device_schema_1 = require("../devices/device.schema");
const telemetry_schema_1 = require("./telemetry.schema");
let SimulationService = SimulationService_1 = class SimulationService {
    deviceModel;
    telemetryModel;
    logger = new common_1.Logger(SimulationService_1.name);
    simulationInterval = null;
    isRunning = false;
    constructor(deviceModel, telemetryModel) {
        this.deviceModel = deviceModel;
        this.telemetryModel = telemetryModel;
    }
    startSimulation() {
        if (this.isRunning) {
            this.logger.warn('La simulación ya está en ejecución.');
            return;
        }
        this.isRunning = true;
        this.logger.log('Iniciando simulador dinámico de telemetría...');
        this.simulationInterval = setInterval(() => this.runSimulationCycle(), 5000);
    }
    stopSimulation() {
        if (!this.isRunning)
            return;
        this.isRunning = false;
        if (this.simulationInterval) {
            clearInterval(this.simulationInterval);
            this.simulationInterval = null;
        }
        this.logger.log('Simulador dinámico detenido.');
    }
    getStatus() {
        return {
            running: this.isRunning,
            intervalMs: 5000,
        };
    }
    async runSimulationCycle() {
        try {
            const devices = await this.deviceModel.find({ status: 'online' }).populate('template');
            if (!devices || devices.length === 0)
                return;
            const now = new Date();
            const telemetryDocs = [];
            for (const device of devices) {
                const template = device.template;
                if (!template || !template.variables)
                    continue;
                const currentValues = {};
                for (const variable of template.variables) {
                    const min = variable.minSimulation !== undefined ? variable.minSimulation : 0;
                    const max = variable.maxSimulation !== undefined ? variable.maxSimulation : 100;
                    let value = 0;
                    if (variable.key === 'doorState' || variable.isBoolean) {
                        value = Math.random() > 0.5;
                    }
                    else {
                        value = Math.round((Math.random() * (max - min) + min) * 100) / 100;
                    }
                    currentValues[variable.key] = value;
                    telemetryDocs.push({
                        deviceId: device.deviceId,
                        sensorId: `${device.deviceId}_${variable.key}`,
                        variable: variable.key,
                        value: value,
                        timestamp: now,
                        location: device.location,
                    });
                }
                device.currentValues = currentValues;
                device.lastUpdated = now;
                await device.save();
            }
            if (telemetryDocs.length > 0) {
                await this.telemetryModel.insertMany(telemetryDocs);
                this.logger.debug(`Se enviaron ${telemetryDocs.length} datos de telemetría para ${devices.length} dispositivos.`);
            }
        }
        catch (error) {
            this.logger.error('Error durante el ciclo de simulación:', error);
        }
    }
};
exports.SimulationService = SimulationService;
exports.SimulationService = SimulationService = SimulationService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(device_schema_1.Device.name)),
    __param(1, (0, mongoose_1.InjectModel)(telemetry_schema_1.Telemetry.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model])
], SimulationService);
//# sourceMappingURL=simulation.service.js.map