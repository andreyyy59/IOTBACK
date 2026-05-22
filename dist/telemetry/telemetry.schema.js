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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TelemetrySchema = exports.Telemetry = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = __importDefault(require("mongoose"));
let Telemetry = class Telemetry {
    deviceId;
    sensorId;
    variable;
    value;
    timestamp;
    location;
};
exports.Telemetry = Telemetry;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Telemetry.prototype, "deviceId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Telemetry.prototype, "sensorId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Telemetry.prototype, "variable", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.default.Schema.Types.Mixed, required: true }),
    __metadata("design:type", Object)
], Telemetry.prototype, "value", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Date)
], Telemetry.prototype, "timestamp", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Telemetry.prototype, "location", void 0);
exports.Telemetry = Telemetry = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Telemetry);
exports.TelemetrySchema = mongoose_1.SchemaFactory.createForClass(Telemetry);
exports.TelemetrySchema.index({ deviceId: 1, timestamp: -1 });
exports.TelemetrySchema.index({ deviceId: 1, variable: 1, timestamp: -1 });
exports.TelemetrySchema.index({ sensorId: 1, timestamp: -1 });
exports.TelemetrySchema.set('collection', 'teletubies');
//# sourceMappingURL=telemetry.schema.js.map