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
exports.DevicesSeedService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const device_schema_1 = require("./device.schema");
let DevicesSeedService = class DevicesSeedService {
    deviceModel;
    constructor(deviceModel) {
        this.deviceModel = deviceModel;
    }
    async onModuleInit() {
        await this.seedDevices();
    }
    async seedDevices() {
        const existingCount = await this.deviceModel.countDocuments();
        if (existingCount > 0) {
            return;
        }
        const devices = [
            {
                deviceId: 'TECH-001',
                name: 'Cuarto Técnico',
                template: device_schema_1.DeviceTemplate.TECHNICAL_ROOM,
                location: 'Cuarto Técnico',
                zones: ['Infraestructura'],
            },
            {
                deviceId: 'LOCK-VIS-001',
                name: 'Camerino Visitante',
                template: device_schema_1.DeviceTemplate.LOCKER_ROOM,
                location: 'Camerinos',
                zones: ['Camerinos'],
            },
            {
                deviceId: 'LOCK-LOC-001',
                name: 'Camerino Local',
                template: device_schema_1.DeviceTemplate.LOCKER_ROOM,
                location: 'Camerinos',
                zones: ['Camerinos'],
            },
            {
                deviceId: 'GATE-EAST-001',
                name: 'Acceso Oriental',
                template: device_schema_1.DeviceTemplate.GATE_ACCESS,
                location: 'Acceso Oriental',
                zones: ['Accesos', 'Oriental'],
            },
            {
                deviceId: 'GATE-WEST-001',
                name: 'Acceso Occidental',
                template: device_schema_1.DeviceTemplate.GATE_ACCESS,
                location: 'Acceso Occidental',
                zones: ['Accesos', 'Occidental'],
            },
            {
                deviceId: 'STAND-N-LOW-001',
                name: 'Norte Baja',
                template: device_schema_1.DeviceTemplate.STAND,
                location: 'Tribuna Norte Baja',
                zones: ['Tribunas', 'Norte', 'Baja'],
            },
            {
                deviceId: 'STAND-N-HIGH-001',
                name: 'Norte Alta',
                template: device_schema_1.DeviceTemplate.STAND,
                location: 'Tribuna Norte Alta',
                zones: ['Tribunas', 'Norte', 'Alta'],
            },
            {
                deviceId: 'STAND-E-001',
                name: 'Oriental',
                template: device_schema_1.DeviceTemplate.STAND,
                location: 'Tribuna Oriental',
                zones: ['Tribunas', 'Oriental'],
            },
            {
                deviceId: 'STAND-W-LOW-001',
                name: 'Occidental Baja',
                template: device_schema_1.DeviceTemplate.STAND,
                location: 'Tribuna Occidental Baja',
                zones: ['Tribunas', 'Occidental', 'Baja'],
            },
            {
                deviceId: 'STAND-W-HIGH-001',
                name: 'Occidental Alta',
                template: device_schema_1.DeviceTemplate.STAND,
                location: 'Tribuna Occidental Alta',
                zones: ['Tribunas', 'Occidental', 'Alta'],
            },
            {
                deviceId: 'STAND-S-LOW-001',
                name: 'Sur Baja',
                template: device_schema_1.DeviceTemplate.STAND,
                location: 'Tribuna Sur Baja',
                zones: ['Tribunas', 'Sur', 'Baja'],
            },
            {
                deviceId: 'STAND-S-HIGH-001',
                name: 'Sur Alta',
                template: device_schema_1.DeviceTemplate.STAND,
                location: 'Tribuna Sur Alta',
                zones: ['Tribunas', 'Sur', 'Alta'],
            },
            {
                deviceId: 'FIELD-001',
                name: 'Cancha',
                template: device_schema_1.DeviceTemplate.FIELD,
                location: 'Campo de Juego',
                zones: ['Campo'],
            },
        ];
        const currentValues = this.getDefaultValues();
        const devicesWithValues = devices.map((d) => ({
            ...d,
            currentValues,
            status: 'online',
            lastConnected: new Date(),
            lastUpdated: new Date(),
        }));
        await this.deviceModel.insertMany(devicesWithValues);
    }
    getDefaultValues() {
        const hour = new Date().getHours();
        const isNight = hour >= 0 && hour <= 5;
        const eventHours = [10, 11, 15, 16, 17, 18, 19, 20, 21];
        const hasEvent = eventHours.includes(hour);
        const rand = (min, max) => Math.round((Math.random() * (max - min) + min) * 100) / 100;
        return {
            temperature: hasEvent ? rand(28, 36) : rand(20, 26),
            humidity: rand(40, 65),
            co2: hasEvent ? rand(800, 2000) : rand(400, 600),
            energyConsumption: rand(0.5, 10),
            voltage: rand(215, 230),
            vibration: rand(0.3, 3),
            smokeLevel: rand(0, 5),
            occupancy: hasEvent ? rand(100, 3000) : rand(0, 50),
            doorState: hasEvent ? true : Math.random() > 0.7,
            waterFlow: hasEvent ? rand(5, 20) : rand(0, 2),
            waterLeak: rand(0, 2),
            soundLevel: hasEvent ? rand(80, 110) : rand(30, 55),
            luminosity: isNight ? rand(10, 100) : rand(500, 50000),
            groundTemperature: rand(18, 32),
            groundHumidity: rand(35, 60),
            grassHumidity: rand(30, 55),
            windSpeed: rand(0, 12),
            rainLevel: Math.random() > 0.8 ? rand(1, 6) : 0,
        };
    }
};
exports.DevicesSeedService = DevicesSeedService;
exports.DevicesSeedService = DevicesSeedService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(device_schema_1.Device.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], DevicesSeedService);
//# sourceMappingURL=devices-seed.service.js.map