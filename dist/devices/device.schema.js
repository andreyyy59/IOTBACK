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
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeviceSchema = exports.Device = exports.TEMPLATE_VARIABLES = exports.DeviceTemplate = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
var DeviceTemplate;
(function (DeviceTemplate) {
    DeviceTemplate["TECHNICAL_ROOM"] = "Technical Room Monitor";
    DeviceTemplate["LOCKER_ROOM"] = "Locker Room Monitor";
    DeviceTemplate["GATE_ACCESS"] = "Gate Access Monitor";
    DeviceTemplate["STAND"] = "Stand Monitor";
    DeviceTemplate["FIELD"] = "Field Monitor";
})(DeviceTemplate || (exports.DeviceTemplate = DeviceTemplate = {}));
exports.TEMPLATE_VARIABLES = {
    [DeviceTemplate.TECHNICAL_ROOM]: [
        { key: 'temperature', name: 'Temperatura', unit: '°C', icon: 'thermostat', min: 0, max: 60, warningThreshold: 35, criticalThreshold: 45 },
        { key: 'humidity', name: 'Humedad relativa', unit: '%', icon: 'water_drop', min: 0, max: 100 },
        { key: 'energyConsumption', name: 'Consumo energético', unit: 'kWh', icon: 'bolt', min: 0 },
        { key: 'voltage', name: 'Voltaje', unit: 'V', icon: 'electric_bolt', min: 0, max: 300, warningThreshold: 240, criticalThreshold: 260 },
        { key: 'vibration', name: 'Vibración', unit: 'mm/s', icon: 'vibration', min: 0, max: 50, warningThreshold: 10, criticalThreshold: 20 },
        { key: 'smokeLevel', name: 'Nivel de humo', unit: 'ppm', icon: 'smoke_free', min: 0, max: 1000, warningThreshold: 100, criticalThreshold: 500 },
    ],
    [DeviceTemplate.LOCKER_ROOM]: [
        { key: 'temperature', name: 'Temperatura', unit: '°C', icon: 'thermostat', min: 15, max: 35, warningThreshold: 28, criticalThreshold: 32 },
        { key: 'humidity', name: 'Humedad relativa', unit: '%', icon: 'water_drop', min: 0, max: 100, warningThreshold: 70, criticalThreshold: 85 },
        { key: 'co2', name: 'CO2', unit: 'ppm', icon: 'air', min: 0, max: 5000, warningThreshold: 1000, criticalThreshold: 2000 },
        { key: 'energyConsumption', name: 'Consumo energético', unit: 'kWh', icon: 'bolt', min: 0 },
        { key: 'waterFlow', name: 'Flujo de agua', unit: 'L/min', icon: 'water', min: 0, max: 100 },
        { key: 'waterLeak', name: 'Fugas de agua', unit: 'L/h', icon: 'warning', min: 0, max: 50, warningThreshold: 5, criticalThreshold: 20 },
    ],
    [DeviceTemplate.GATE_ACCESS]: [
        { key: 'occupancy', name: 'Aforo', unit: 'personas', icon: 'group', min: 0, max: 5000 },
        { key: 'doorState', name: 'Estado de la puerta', unit: '', icon: 'door_front', isBoolean: true },
        { key: 'temperature', name: 'Temperatura', unit: '°C', icon: 'thermostat', min: -10, max: 50 },
        { key: 'humidity', name: 'Humedad relativa', unit: '%', icon: 'water_drop', min: 0, max: 100 },
        { key: 'smokeLevel', name: 'Nivel de humo', unit: 'ppm', icon: 'smoke_free', min: 0, max: 1000, warningThreshold: 100, criticalThreshold: 500 },
        { key: 'timestamp', name: 'Hora', unit: '', icon: 'schedule', isTimestamp: true },
    ],
    [DeviceTemplate.STAND]: [
        { key: 'temperature', name: 'Temperatura', unit: '°C', icon: 'thermostat', min: -10, max: 50 },
        { key: 'humidity', name: 'Humedad relativa', unit: '%', icon: 'water_drop', min: 0, max: 100 },
        { key: 'co2', name: 'CO2', unit: 'ppm', icon: 'air', min: 0, max: 5000, warningThreshold: 1000, criticalThreshold: 2000 },
        { key: 'soundLevel', name: 'Nivel de sonido', unit: 'dB', icon: 'volume_up', min: 0, max: 140, warningThreshold: 85, criticalThreshold: 100 },
        { key: 'occupancy', name: 'Aforo', unit: 'personas', icon: 'group', min: 0 },
        { key: 'luminosity', name: 'Luminosidad', unit: 'lux', icon: 'light_mode', min: 0, max: 100000 },
    ],
    [DeviceTemplate.FIELD]: [
        { key: 'groundTemperature', name: 'Temperatura del suelo', unit: '°C', icon: 'terrain', min: -5, max: 60 },
        { key: 'groundHumidity', name: 'Humedad del suelo', unit: '%', icon: 'grass', min: 0, max: 100 },
        { key: 'grassHumidity', name: 'Humedad del césped', unit: '%', icon: 'eco', min: 0, max: 100 },
        { key: 'luminosity', name: 'Luminosidad', unit: 'lux', icon: 'light_mode', min: 0, max: 100000 },
        { key: 'windSpeed', name: 'Velocidad del viento', unit: 'km/h', icon: 'air', min: 0, max: 200 },
        { key: 'rainLevel', name: 'Nivel de lluvia', unit: 'mm', icon: 'grain', min: 0, max: 100, warningThreshold: 10, criticalThreshold: 50 },
        { key: 'co2', name: 'CO2', unit: 'ppm', icon: 'air', min: 0, max: 5000 },
    ],
};
let Device = class Device {
    name;
    deviceId;
    template;
    status;
    location;
    zones;
    currentValues;
    lastConnected;
    lastUpdated;
};
exports.Device = Device;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Device.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true }),
    __metadata("design:type", String)
], Device.prototype, "deviceId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Schema.Types.ObjectId, ref: 'Template', required: true }),
    __metadata("design:type", Object)
], Device.prototype, "template", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 'online' }),
    __metadata("design:type", String)
], Device.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Device.prototype, "location", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [String] }),
    __metadata("design:type", Array)
], Device.prototype, "zones", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object }),
    __metadata("design:type", Object)
], Device.prototype, "currentValues", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], Device.prototype, "lastConnected", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], Device.prototype, "lastUpdated", void 0);
exports.Device = Device = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Device);
exports.DeviceSchema = mongoose_1.SchemaFactory.createForClass(Device);
//# sourceMappingURL=device.schema.js.map