"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var SeedService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const bcrypt = __importStar(require("bcryptjs"));
const device_schema_1 = require("../devices/device.schema");
const sensor_schema_1 = require("../sensors/sensor.schema");
const telemetry_schema_1 = require("../telemetry/telemetry.schema");
const alert_schema_1 = require("../alerts/alert.schema");
const template_schema_1 = require("../templates/template.schema");
const SEEDED_DEVICES = [
    { deviceId: 'TECH-001', name: 'Cuarto Técnico', template: device_schema_1.DeviceTemplate.TECHNICAL_ROOM, location: 'Cuarto Técnico', zones: ['Infraestructura'] },
    { deviceId: 'LOCK-VIS-001', name: 'Camerino Visitante', template: device_schema_1.DeviceTemplate.LOCKER_ROOM, location: 'Camerinos', zones: ['Camerinos'] },
    { deviceId: 'LOCK-LOC-001', name: 'Camerino Local', template: device_schema_1.DeviceTemplate.LOCKER_ROOM, location: 'Camerinos', zones: ['Camerinos'] },
    { deviceId: 'GATE-EAST-001', name: 'Acceso Oriental', template: device_schema_1.DeviceTemplate.GATE_ACCESS, location: 'Acceso Oriental', zones: ['Accesos', 'Oriental'] },
    { deviceId: 'GATE-WEST-001', name: 'Acceso Occidental', template: device_schema_1.DeviceTemplate.GATE_ACCESS, location: 'Acceso Occidental', zones: ['Accesos', 'Occidental'] },
    { deviceId: 'STAND-N-LOW-001', name: 'Norte Baja', template: device_schema_1.DeviceTemplate.STAND, location: 'Tribuna Norte Baja', zones: ['Tribunas', 'Norte', 'Baja'] },
    { deviceId: 'STAND-N-HIGH-001', name: 'Norte Alta', template: device_schema_1.DeviceTemplate.STAND, location: 'Tribuna Norte Alta', zones: ['Tribunas', 'Norte', 'Alta'] },
    { deviceId: 'STAND-E-001', name: 'Oriental', template: device_schema_1.DeviceTemplate.STAND, location: 'Tribuna Oriental', zones: ['Tribunas', 'Oriental'] },
    { deviceId: 'STAND-W-LOW-001', name: 'Occidental Baja', template: device_schema_1.DeviceTemplate.STAND, location: 'Tribuna Occidental Baja', zones: ['Tribunas', 'Occidental', 'Baja'] },
    { deviceId: 'STAND-W-HIGH-001', name: 'Occidental Alta', template: device_schema_1.DeviceTemplate.STAND, location: 'Tribuna Occidental Alta', zones: ['Tribunas', 'Occidental', 'Alta'] },
    { deviceId: 'STAND-S-LOW-001', name: 'Sur Baja', template: device_schema_1.DeviceTemplate.STAND, location: 'Tribuna Sur Baja', zones: ['Tribunas', 'Sur', 'Baja'] },
    { deviceId: 'STAND-S-HIGH-001', name: 'Sur Alta', template: device_schema_1.DeviceTemplate.STAND, location: 'Tribuna Sur Alta', zones: ['Tribunas', 'Sur', 'Alta'] },
    { deviceId: 'FIELD-001', name: 'Cancha', template: device_schema_1.DeviceTemplate.FIELD, location: 'Campo de Juego', zones: ['Campo'] },
];
const SENSOR_NAMES = {
    temperature: { name: 'Temperatura', unit: '°C', min: 0, max: 60 },
    humidity: { name: 'Humedad', unit: '%', min: 0, max: 100 },
    co2: { name: 'CO2', unit: 'ppm', min: 0, max: 5000 },
    energyConsumption: { name: 'Consumo Energético', unit: 'kWh', min: 0, max: 999 },
    voltage: { name: 'Voltaje', unit: 'V', min: 0, max: 300 },
    vibration: { name: 'Vibración', unit: 'mm/s', min: 0, max: 50 },
    smokeLevel: { name: 'Nivel de Humo', unit: 'ppm', min: 0, max: 1000 },
    occupancy: { name: 'Aforo', unit: 'personas', min: 0, max: 5000 },
    doorState: { name: 'Estado Puerta', unit: '-', min: 0, max: 1 },
    waterFlow: { name: 'Flujo de Agua', unit: 'L/min', min: 0, max: 100 },
    waterLeak: { name: 'Fuga de Agua', unit: 'L/h', min: 0, max: 50 },
    soundLevel: { name: 'Nivel de Sonido', unit: 'dB', min: 0, max: 140 },
    luminosity: { name: 'Luminosidad', unit: 'lux', min: 0, max: 100000 },
    groundTemperature: { name: 'Temp. Suelo', unit: '°C', min: -5, max: 60 },
    groundHumidity: { name: 'Humedad Suelo', unit: '%', min: 0, max: 100 },
    grassHumidity: { name: 'Humedad Césped', unit: '%', min: 0, max: 100 },
    windSpeed: { name: 'Viento', unit: 'km/h', min: 0, max: 200 },
    rainLevel: { name: 'Lluvia', unit: 'mm', min: 0, max: 100 },
};
const TEMPLATE_VARIABLES_SEED = {
    [device_schema_1.DeviceTemplate.TECHNICAL_ROOM]: ['temperature', 'humidity', 'energyConsumption', 'voltage', 'vibration', 'smokeLevel'],
    [device_schema_1.DeviceTemplate.LOCKER_ROOM]: ['temperature', 'humidity', 'co2', 'energyConsumption', 'waterFlow', 'waterLeak'],
    [device_schema_1.DeviceTemplate.GATE_ACCESS]: ['occupancy', 'doorState', 'temperature', 'humidity', 'smokeLevel'],
    [device_schema_1.DeviceTemplate.STAND]: ['temperature', 'humidity', 'co2', 'soundLevel', 'occupancy', 'luminosity'],
    [device_schema_1.DeviceTemplate.FIELD]: ['groundTemperature', 'groundHumidity', 'grassHumidity', 'luminosity', 'windSpeed', 'rainLevel', 'co2'],
};
function randomBetween(min, max) {
    return Math.round((Math.random() * (max - min) + min) * 100) / 100;
}
function generateTemplateValues(template, hour, hasEvent) {
    const base = {};
    const isNight = hour >= 0 && hour <= 5;
    const isAfternoon = hour >= 12 && hour <= 15;
    const isEvening = hour >= 18 && hour <= 22;
    switch (template) {
        case device_schema_1.DeviceTemplate.FIELD:
            base.groundTemperature = randomBetween(isNight ? 18 : isAfternoon ? 28 : 22, isNight ? 22 : isAfternoon ? 35 : 28);
            base.groundHumidity = randomBetween(isNight ? 50 : 35, isNight ? 65 : 50);
            base.grassHumidity = randomBetween(isNight ? 55 : 30, isNight ? 70 : 45);
            base.luminosity = isNight ? randomBetween(0, 50) : randomBetween(500, hasEvent ? 2000 : 80000);
            base.windSpeed = randomBetween(0, hasEvent ? 8 : 15);
            base.rainLevel = Math.random() > 0.85 ? randomBetween(1, 8) : 0;
            base.co2 = randomBetween(350, hasEvent ? 800 : 500);
            break;
        case device_schema_1.DeviceTemplate.STAND:
            base.temperature = randomBetween(isNight ? 20 : isAfternoon ? 28 : 24, isNight ? 24 : isAfternoon ? 36 : 30);
            base.humidity = randomBetween(isNight ? 50 : 35, isNight ? 65 : 55);
            base.co2 = hasEvent ? randomBetween(1200, 2500) : randomBetween(400, 800);
            base.soundLevel = hasEvent ? randomBetween(85, 115) : randomBetween(30, 60);
            base.occupancy = hasEvent ? randomBetween(500, 4000) : randomBetween(0, 100);
            base.luminosity = isNight ? randomBetween(10, 200) : randomBetween(1000, 50000);
            break;
        case device_schema_1.DeviceTemplate.LOCKER_ROOM:
            base.temperature = randomBetween(20, 26);
            base.humidity = randomBetween(50, 75);
            base.co2 = randomBetween(400, 900);
            base.energyConsumption = randomBetween(0.5, 4);
            base.waterFlow = hasEvent ? randomBetween(8, 25) : randomBetween(0, 3);
            base.waterLeak = Math.random() > 0.92 ? randomBetween(1, 10) : 0;
            break;
        case device_schema_1.DeviceTemplate.TECHNICAL_ROOM:
            base.temperature = randomBetween(isNight ? 22 : 25, isNight ? 26 : 33);
            base.humidity = randomBetween(35, 55);
            base.energyConsumption = randomBetween(2, 12);
            base.voltage = randomBetween(215, 230);
            base.vibration = randomBetween(0.3, 3.5);
            base.smokeLevel = randomBetween(0, Math.random() > 0.9 ? 50 : 5);
            break;
        case device_schema_1.DeviceTemplate.GATE_ACCESS:
            base.temperature = randomBetween(isNight ? 20 : 26, isNight ? 24 : 34);
            base.humidity = randomBetween(40, 60);
            base.occupancy = hasEvent ? randomBetween(100, 3000) : randomBetween(0, 50);
            base.doorState = hasEvent ? (Math.random() > 0.3 ? 1 : 0) : (Math.random() > 0.8 ? 1 : 0);
            base.smokeLevel = randomBetween(0, 5);
            break;
    }
    return base;
}
let SeedService = SeedService_1 = class SeedService {
    userModel;
    sensorModel;
    telemetryModel;
    alertModel;
    deviceModel;
    templateModel;
    logger = new common_1.Logger(SeedService_1.name);
    constructor(userModel, sensorModel, telemetryModel, alertModel, deviceModel, templateModel) {
        this.userModel = userModel;
        this.sensorModel = sensorModel;
        this.telemetryModel = telemetryModel;
        this.alertModel = alertModel;
        this.deviceModel = deviceModel;
        this.templateModel = templateModel;
    }
    async onModuleInit() {
        await this.seedAll();
    }
    async seedAll() {
        const forceSeed = process.env.FORCE_SEED === 'true';
        this.logger.log(`Iniciando seed de la base de datos...${forceSeed ? ' (FORZADO)' : ''}`);
        if (forceSeed) {
            await Promise.all([
                this.userModel.deleteMany({}),
                this.sensorModel.deleteMany({}),
                this.telemetryModel.deleteMany({}),
                this.alertModel.deleteMany({}),
            ]);
            this.logger.log('Datos anteriores eliminados (FORCE_SEED=true)');
        }
        await this.seedUsers();
        await this.seedTemplates();
        await this.seedSensors();
        await this.seedTelemetry();
        await this.seedAlerts();
        await this.updateDeviceValues();
        this.logger.log('Seed completado exitosamente.');
    }
    async seedUsers() {
        const existing = await this.userModel.countDocuments();
        if (existing > 0)
            return;
        const salt = await bcrypt.genSalt();
        const hash = await bcrypt.hash('admin123', salt);
        await this.userModel.create({
            username: 'admin',
            passwordHash: hash,
            email: 'admin@estadio.com',
            role: 'admin',
        });
        this.logger.log('Usuario admin creado (admin / admin123)');
    }
    async seedTemplates() {
        const existing = await this.templateModel.countDocuments();
        if (existing > 0)
            return;
        const templateMap = new Map();
        for (const key of Object.keys(device_schema_1.DeviceTemplate)) {
            const templateName = device_schema_1.DeviceTemplate[key];
            const variables = TEMPLATE_VARIABLES_SEED[templateName].map(v => {
                const meta = SENSOR_NAMES[v];
                return {
                    key: v,
                    name: meta?.name || v,
                    unit: meta?.unit || '',
                    icon: 'sensors',
                    minSimulation: meta?.min || 0,
                    maxSimulation: meta?.max || 100,
                };
            });
            const tpl = await this.templateModel.create({
                name: templateName,
                description: `Plantilla base para ${templateName}`,
                variables: variables
            });
            templateMap.set(templateName, tpl._id.toString());
        }
        const devices = await this.deviceModel.find();
        for (const dev of devices) {
            const templateId = templateMap.get(dev.template);
            if (templateId) {
                dev.template = templateId;
                await dev.save();
            }
        }
        this.logger.log(`${templateMap.size} plantillas creadas y dispositivos migrados`);
    }
    async seedSensors() {
        const existing = await this.sensorModel.countDocuments();
        if (existing > 0)
            return;
        const sensors = [];
        for (const dev of SEEDED_DEVICES) {
            const variables = TEMPLATE_VARIABLES_SEED[dev.template];
            for (const variable of variables) {
                const meta = SENSOR_NAMES[variable];
                if (!meta)
                    continue;
                sensors.push({
                    name: `${dev.name} - ${meta.name}`,
                    sensorId: `${dev.deviceId}_${variable}`,
                    type: variable,
                    unit: meta.unit,
                    deviceId: dev.deviceId,
                    status: 'active',
                    minValue: meta.min,
                    maxValue: meta.max,
                });
            }
        }
        await this.sensorModel.insertMany(sensors);
        this.logger.log(`${sensors.length} sensores creados`);
    }
    async seedTelemetry() {
        const existing = await this.telemetryModel.countDocuments();
        if (existing > 0)
            return;
        const now = new Date();
        const batchSize = 500;
        let totalInserted = 0;
        const buffer = [];
        const hasEvent = (h) => {
            const eventHours = [10, 11, 15, 16, 17, 18, 19, 20, 21];
            return eventHours.includes(h);
        };
        for (let h = 48; h >= 0; h--) {
            for (let m = 0; m < 60; m += 30) {
                const timestamp = new Date(now.getTime() - (h * 60 * 60 * 1000) - (m * 60 * 1000));
                const hour = timestamp.getHours();
                const eventActive = hasEvent(hour);
                for (const dev of SEEDED_DEVICES) {
                    const values = generateTemplateValues(dev.template, hour, eventActive);
                    const variables = TEMPLATE_VARIABLES_SEED[dev.template];
                    for (const variable of variables) {
                        let value = values[variable];
                        if (variable === 'doorState') {
                            value = values.doorState ? 1 : 0;
                        }
                        if (value === undefined)
                            continue;
                        buffer.push({
                            deviceId: dev.deviceId,
                            sensorId: `${dev.deviceId}_${variable}`,
                            variable,
                            value,
                            timestamp,
                            location: dev.location,
                        });
                        if (buffer.length >= batchSize) {
                            await this.telemetryModel.insertMany(buffer);
                            totalInserted += buffer.length;
                            buffer.length = 0;
                        }
                    }
                }
            }
        }
        if (buffer.length > 0) {
            await this.telemetryModel.insertMany(buffer);
            totalInserted += buffer.length;
        }
        this.logger.log(`${totalInserted} registros de telemetría creados`);
    }
    async seedAlerts() {
        const existing = await this.alertModel.countDocuments();
        if (existing > 0)
            return;
        const now = new Date();
        const alerts = [
            {
                alertId: 'ALT-001',
                deviceId: 'STAND-N-LOW-001',
                sensorId: 'STAND-N-LOW-001_temperature',
                type: 'temperature',
                severity: 'warning',
                message: 'Temperatura elevada en Tribuna Norte Baja: 38.5°C',
                value: 38.5,
                threshold: 35,
                status: 'active',
                triggeredAt: new Date(now.getTime() - 2 * 60 * 60 * 1000),
            },
            {
                alertId: 'ALT-002',
                deviceId: 'STAND-E-001',
                sensorId: 'STAND-E-001_co2',
                type: 'co2',
                severity: 'critical',
                message: 'Nivel de CO2 crítico en Tribuna Oriental: 2100 ppm',
                value: 2100,
                threshold: 2000,
                status: 'active',
                triggeredAt: new Date(now.getTime() - 1 * 60 * 60 * 1000),
            },
            {
                alertId: 'ALT-003',
                deviceId: 'FIELD-001',
                sensorId: 'FIELD-001_rainLevel',
                type: 'rainLevel',
                severity: 'warning',
                message: 'Lluvia detectada en el campo: 12 mm/h',
                value: 12,
                threshold: 10,
                status: 'active',
                triggeredAt: new Date(now.getTime() - 4 * 60 * 60 * 1000),
            },
            {
                alertId: 'ALT-004',
                deviceId: 'TECH-001',
                sensorId: 'TECH-001_vibration',
                type: 'vibration',
                severity: 'warning',
                message: 'Vibración alta en cuarto técnico: 15 mm/s',
                value: 15,
                threshold: 10,
                status: 'acknowledged',
                triggeredAt: new Date(now.getTime() - 24 * 60 * 60 * 1000),
                acknowledgedAt: new Date(now.getTime() - 20 * 60 * 60 * 1000),
            },
            {
                alertId: 'ALT-005',
                deviceId: 'STAND-W-LOW-001',
                sensorId: 'STAND-W-LOW-001_soundLevel',
                type: 'soundLevel',
                severity: 'warning',
                message: 'Nivel de sonido elevado en Occidental Baja: 92 dB',
                value: 92,
                threshold: 85,
                status: 'active',
                triggeredAt: new Date(now.getTime() - 3 * 60 * 60 * 1000),
            },
            {
                alertId: 'ALT-006',
                deviceId: 'STAND-S-HIGH-001',
                sensorId: 'STAND-S-HIGH-001_co2',
                type: 'co2',
                severity: 'warning',
                message: 'CO2 elevado en Sur Alta: 1500 ppm',
                value: 1500,
                threshold: 1000,
                status: 'active',
                triggeredAt: new Date(now.getTime() - 5 * 60 * 60 * 1000),
            },
            {
                alertId: 'ALT-007',
                deviceId: 'TECH-001',
                sensorId: 'TECH-001_temperature',
                type: 'temperature',
                severity: 'critical',
                message: 'Temperatura crítica en cuarto técnico: 47°C',
                value: 47,
                threshold: 45,
                status: 'acknowledged',
                triggeredAt: new Date(now.getTime() - 48 * 60 * 60 * 1000),
                acknowledgedAt: new Date(now.getTime() - 40 * 60 * 60 * 1000),
            },
            {
                alertId: 'ALT-008',
                deviceId: 'GATE-EAST-001',
                sensorId: 'GATE-EAST-001_smokeLevel',
                type: 'smokeLevel',
                severity: 'critical',
                message: 'Detección de humo en Acceso Oriental: 520 ppm',
                value: 520,
                threshold: 500,
                status: 'active',
                triggeredAt: new Date(now.getTime() - 30 * 60 * 1000),
            },
            {
                alertId: 'ALT-009',
                deviceId: 'LOCK-VIS-001',
                sensorId: 'LOCK-VIS-001_waterLeak',
                type: 'waterLeak',
                severity: 'warning',
                message: 'Posible fuga de agua en Camerino Visitante: 8 L/h',
                value: 8,
                threshold: 5,
                status: 'active',
                triggeredAt: new Date(now.getTime() - 6 * 60 * 60 * 1000),
            },
            {
                alertId: 'ALT-010',
                deviceId: 'TECH-001',
                sensorId: 'TECH-001_smokeLevel',
                type: 'smokeLevel',
                severity: 'info',
                message: 'Prueba de sensor de humo en cuarto técnico completada',
                value: 0,
                threshold: 100,
                status: 'acknowledged',
                triggeredAt: new Date(now.getTime() - 72 * 60 * 60 * 1000),
                acknowledgedAt: new Date(now.getTime() - 70 * 60 * 60 * 1000),
            },
        ];
        await this.alertModel.insertMany(alerts);
        this.logger.log(`${alerts.length} alertas creadas`);
    }
    async updateDeviceValues() {
        const devices = await this.deviceModel.find().populate('template');
        if (devices.length === 0)
            return;
        const now = new Date();
        const hour = now.getHours();
        const eventHours = [10, 11, 15, 16, 17, 18, 19, 20, 21];
        const hasEvent = eventHours.includes(hour);
        for (const device of devices) {
            const templateName = device.template?.name || device.template;
            const values = generateTemplateValues(templateName, hour, hasEvent);
            device.currentValues = values;
            device.lastUpdated = now;
            device.lastConnected = now;
            await device.save();
        }
        this.logger.log(`${devices.length} dispositivos actualizados con valores en tiempo real`);
    }
};
exports.SeedService = SeedService;
exports.SeedService = SeedService = SeedService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)('User')),
    __param(1, (0, mongoose_1.InjectModel)(sensor_schema_1.Sensor.name)),
    __param(2, (0, mongoose_1.InjectModel)(telemetry_schema_1.Telemetry.name)),
    __param(3, (0, mongoose_1.InjectModel)(alert_schema_1.Alert.name)),
    __param(4, (0, mongoose_1.InjectModel)(device_schema_1.Device.name)),
    __param(5, (0, mongoose_1.InjectModel)(template_schema_1.Template.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model])
], SeedService);
//# sourceMappingURL=seed.service.js.map