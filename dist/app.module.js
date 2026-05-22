"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const devices_module_1 = require("./devices/devices.module");
const sensors_module_1 = require("./sensors/sensors.module");
const telemetry_module_1 = require("./telemetry/telemetry.module");
const alerts_module_1 = require("./alerts/alerts.module");
const auth_module_1 = require("./auth/auth.module");
const users_module_1 = require("./users/users.module");
const seed_module_1 = require("./seed/seed.module");
const templates_module_1 = require("./templates/templates.module");
const dashboards_module_1 = require("./dashboards/dashboards.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            mongoose_1.MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb+srv://amorales96_db_user:Z3x7DWmahX6WlkWm@cluster0.dkv8tye.mongodb.net/nest?appName=Cluster0'),
            devices_module_1.DevicesModule,
            sensors_module_1.SensorsModule,
            telemetry_module_1.TelemetryModule,
            alerts_module_1.AlertsModule,
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            seed_module_1.SeedModule,
            templates_module_1.TemplatesModule,
            dashboards_module_1.DashboardsModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map