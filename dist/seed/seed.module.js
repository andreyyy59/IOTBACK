"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedModule = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const seed_service_1 = require("./seed.service");
const device_schema_1 = require("../devices/device.schema");
const sensor_schema_1 = require("../sensors/sensor.schema");
const telemetry_schema_1 = require("../telemetry/telemetry.schema");
const alert_schema_1 = require("../alerts/alert.schema");
const user_schema_1 = require("../users/schemas/user.schema");
const template_schema_1 = require("../templates/template.schema");
let SeedModule = class SeedModule {
};
exports.SeedModule = SeedModule;
exports.SeedModule = SeedModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: device_schema_1.Device.name, schema: device_schema_1.DeviceSchema },
                { name: sensor_schema_1.Sensor.name, schema: sensor_schema_1.SensorSchema },
                { name: telemetry_schema_1.Telemetry.name, schema: telemetry_schema_1.TelemetrySchema },
                { name: alert_schema_1.Alert.name, schema: alert_schema_1.AlertSchema },
                { name: user_schema_1.User.name, schema: user_schema_1.UserSchema },
                { name: template_schema_1.Template.name, schema: template_schema_1.TemplateSchema },
            ]),
        ],
        providers: [seed_service_1.SeedService],
    })
], SeedModule);
//# sourceMappingURL=seed.module.js.map