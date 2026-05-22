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
exports.DevicesController = void 0;
const common_1 = require("@nestjs/common");
const devices_service_1 = require("./devices.service");
const device_schema_1 = require("./device.schema");
const telemetry_service_1 = require("../telemetry/telemetry.service");
let DevicesController = class DevicesController {
    devicesService;
    telemetryService;
    constructor(devicesService, telemetryService) {
        this.devicesService = devicesService;
        this.telemetryService = telemetryService;
    }
    create(createDeviceDto) {
        return this.devicesService.create(createDeviceDto);
    }
    findAll() {
        return this.devicesService.findAll();
    }
    getTemplates() {
        return this.devicesService.getAllTemplates();
    }
    getTemplateVariables(template) {
        return this.devicesService.getVariablesForTemplate(template);
    }
    findByZone(zone) {
        return this.devicesService.findByZone(zone);
    }
    findByTemplate(template) {
        return this.devicesService.findByTemplate(template);
    }
    findByLocation(location) {
        return this.devicesService.findByLocation(location);
    }
    findByStatus(status) {
        return this.devicesService.findByStatus(status);
    }
    async findAllWithTelemetry() {
        const devices = await this.devicesService.findAll();
        const telemetryMap = await this.telemetryService.getAllDeviceLatestTelemetry();
        return devices.map(device => ({
            ...device,
            currentValues: telemetryMap.get(device.deviceId)?.currentValues || device.currentValues || {},
            lastUpdated: telemetryMap.get(device.deviceId)?.lastUpdated || device.lastUpdated,
            status: this.calculateStatus(device, telemetryMap.get(device.deviceId))
        }));
    }
    calculateStatus(device, telemetry) {
        if (!telemetry)
            return device.status || 'offline';
        const criticalThresholds = {
            temperatureC: { threshold: 45, variable: 'temperature' },
            humidityPercent: { threshold: 85, variable: 'humidity' },
            smokeLevelPercent: { threshold: 500, variable: 'smokeLevel' },
        };
        for (const [telemetryVar, config] of Object.entries(criticalThresholds)) {
            const dashboardVar = this.telemetryService['mapVariableName'](telemetryVar);
            const value = telemetry?.currentValues?.[dashboardVar];
            if (value !== undefined && Number(value) >= config.threshold) {
                return 'critical';
            }
        }
        if (telemetry?.lastUpdated) {
            const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
            if (new Date(telemetry.lastUpdated) < fiveMinutesAgo) {
                return 'offline';
            }
        }
        return 'online';
    }
    findByDeviceId(deviceId) {
        return this.devicesService.findByDeviceId(deviceId);
    }
    findOne(id) {
        return this.devicesService.findOne(id);
    }
    update(id, updateDeviceDto) {
        return this.devicesService.update(id, updateDeviceDto);
    }
    updateValues(deviceId, values) {
        return this.devicesService.updateValues(deviceId, values);
    }
    updateStatus(deviceId, status) {
        return this.devicesService.updateStatus(deviceId, status);
    }
    delete(id) {
        return this.devicesService.delete(id);
    }
};
exports.DevicesController = DevicesController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], DevicesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DevicesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('templates'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], DevicesController.prototype, "getTemplates", null);
__decorate([
    (0, common_1.Get)('templates/:template/variables'),
    __param(0, (0, common_1.Param)('template')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DevicesController.prototype, "getTemplateVariables", null);
__decorate([
    (0, common_1.Get)('zone/:zone'),
    __param(0, (0, common_1.Param)('zone')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DevicesController.prototype, "findByZone", null);
__decorate([
    (0, common_1.Get)('template/:template'),
    __param(0, (0, common_1.Param)('template')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DevicesController.prototype, "findByTemplate", null);
__decorate([
    (0, common_1.Get)('location/:location'),
    __param(0, (0, common_1.Param)('location')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DevicesController.prototype, "findByLocation", null);
__decorate([
    (0, common_1.Get)('status/:status'),
    __param(0, (0, common_1.Param)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DevicesController.prototype, "findByStatus", null);
__decorate([
    (0, common_1.Get)('with-telemetry'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DevicesController.prototype, "findAllWithTelemetry", null);
__decorate([
    (0, common_1.Get)('deviceId/:deviceId'),
    __param(0, (0, common_1.Param)('deviceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DevicesController.prototype, "findByDeviceId", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DevicesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], DevicesController.prototype, "update", null);
__decorate([
    (0, common_1.Put)('deviceId/:deviceId/values'),
    __param(0, (0, common_1.Param)('deviceId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], DevicesController.prototype, "updateValues", null);
__decorate([
    (0, common_1.Put)('deviceId/:deviceId/status'),
    __param(0, (0, common_1.Param)('deviceId')),
    __param(1, (0, common_1.Body)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], DevicesController.prototype, "updateStatus", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], DevicesController.prototype, "delete", null);
exports.DevicesController = DevicesController = __decorate([
    (0, common_1.Controller)('devices'),
    __metadata("design:paramtypes", [devices_service_1.DevicesService,
        telemetry_service_1.TelemetryService])
], DevicesController);
//# sourceMappingURL=devices.controller.js.map