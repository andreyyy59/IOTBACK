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
exports.TelemetryController = void 0;
const common_1 = require("@nestjs/common");
const telemetry_service_1 = require("./telemetry.service");
let TelemetryController = class TelemetryController {
    telemetryService;
    constructor(telemetryService) {
        this.telemetryService = telemetryService;
    }
    create(createTelemetryDto) {
        return this.telemetryService.create(createTelemetryDto);
    }
    createBulk(data) {
        return this.telemetryService.createBulk(data);
    }
    createFromDevice(deviceId, values) {
        const data = Object.entries(values).map(([variable, value]) => ({
            deviceId,
            variable,
            value,
        }));
        return this.telemetryService.createBulk(data);
    }
    findAll(limit) {
        return this.telemetryService.findAll(limit ? parseInt(limit) : 100);
    }
    findByDevice(deviceId, limit) {
        return this.telemetryService.findByDevice(deviceId, limit ? parseInt(limit) : 100);
    }
    findByDeviceAndVariable(deviceId, variable, limit) {
        return this.telemetryService.findByDeviceAndVariable(deviceId, variable, limit ? parseInt(limit) : 100);
    }
    getLatestByDevice(deviceId) {
        return this.telemetryService.getLatestByDevice(deviceId);
    }
    getLatestValues(deviceId) {
        return this.telemetryService.getLatestValues(deviceId);
    }
    getVariableStats(deviceId, variable, hours) {
        return this.telemetryService.getVariableStats(deviceId, variable, hours ? parseInt(hours) : 24);
    }
    getTimeSeriesData(deviceId, variable, start, end, interval) {
        return this.telemetryService.getTimeSeriesData(deviceId, variable, new Date(start), new Date(end), interval ? parseInt(interval) : 5);
    }
    findBySensor(sensorId, limit) {
        return this.telemetryService.findBySensor(sensorId, limit ? parseInt(limit) : 100);
    }
    findByTimeRange(deviceId, start, end) {
        return this.telemetryService.findByTimeRange(deviceId, new Date(start), new Date(end));
    }
    getStats(sensorId, hours) {
        return this.telemetryService.getStats(sensorId, hours ? parseInt(hours) : 24);
    }
    startSimulation() {
        return this.telemetryService.startSimulation();
    }
    stopSimulation() {
        return this.telemetryService.stopSimulation();
    }
    getSimulationStatus() {
        return this.telemetryService.getSimulationStatus();
    }
};
exports.TelemetryController = TelemetryController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], TelemetryController.prototype, "create", null);
__decorate([
    (0, common_1.Post)('bulk'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array]),
    __metadata("design:returntype", void 0)
], TelemetryController.prototype, "createBulk", null);
__decorate([
    (0, common_1.Post)('device/:deviceId'),
    __param(0, (0, common_1.Param)('deviceId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], TelemetryController.prototype, "createFromDevice", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TelemetryController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('device/:deviceId'),
    __param(0, (0, common_1.Param)('deviceId')),
    __param(1, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], TelemetryController.prototype, "findByDevice", null);
__decorate([
    (0, common_1.Get)('device/:deviceId/variable/:variable'),
    __param(0, (0, common_1.Param)('deviceId')),
    __param(1, (0, common_1.Param)('variable')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], TelemetryController.prototype, "findByDeviceAndVariable", null);
__decorate([
    (0, common_1.Get)('device/:deviceId/latest'),
    __param(0, (0, common_1.Param)('deviceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TelemetryController.prototype, "getLatestByDevice", null);
__decorate([
    (0, common_1.Get)('device/:deviceId/latest-values'),
    __param(0, (0, common_1.Param)('deviceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TelemetryController.prototype, "getLatestValues", null);
__decorate([
    (0, common_1.Get)('device/:deviceId/stats/:variable'),
    __param(0, (0, common_1.Param)('deviceId')),
    __param(1, (0, common_1.Param)('variable')),
    __param(2, (0, common_1.Query)('hours')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], TelemetryController.prototype, "getVariableStats", null);
__decorate([
    (0, common_1.Get)('device/:deviceId/timeseries'),
    __param(0, (0, common_1.Param)('deviceId')),
    __param(1, (0, common_1.Query)('variable')),
    __param(2, (0, common_1.Query)('start')),
    __param(3, (0, common_1.Query)('end')),
    __param(4, (0, common_1.Query)('interval')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String]),
    __metadata("design:returntype", void 0)
], TelemetryController.prototype, "getTimeSeriesData", null);
__decorate([
    (0, common_1.Get)('sensor/:sensorId'),
    __param(0, (0, common_1.Param)('sensorId')),
    __param(1, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], TelemetryController.prototype, "findBySensor", null);
__decorate([
    (0, common_1.Get)('device/:deviceId/range'),
    __param(0, (0, common_1.Param)('deviceId')),
    __param(1, (0, common_1.Query)('start')),
    __param(2, (0, common_1.Query)('end')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], TelemetryController.prototype, "findByTimeRange", null);
__decorate([
    (0, common_1.Get)('sensor/:sensorId/stats'),
    __param(0, (0, common_1.Param)('sensorId')),
    __param(1, (0, common_1.Query)('hours')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], TelemetryController.prototype, "getStats", null);
__decorate([
    (0, common_1.Post)('simulation/start'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TelemetryController.prototype, "startSimulation", null);
__decorate([
    (0, common_1.Post)('simulation/stop'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TelemetryController.prototype, "stopSimulation", null);
__decorate([
    (0, common_1.Get)('simulation/status'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TelemetryController.prototype, "getSimulationStatus", null);
exports.TelemetryController = TelemetryController = __decorate([
    (0, common_1.Controller)('telemetry'),
    __metadata("design:paramtypes", [telemetry_service_1.TelemetryService])
], TelemetryController);
//# sourceMappingURL=telemetry.controller.js.map