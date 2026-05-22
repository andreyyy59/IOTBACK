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
exports.AlertsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const alert_schema_1 = require("./alert.schema");
let AlertsService = class AlertsService {
    alertModel;
    constructor(alertModel) {
        this.alertModel = alertModel;
    }
    async create(createAlertDto) {
        const createdAlert = new this.alertModel(createAlertDto);
        return createdAlert.save();
    }
    async findAll(status) {
        const query = status ? { status } : {};
        return this.alertModel.find(query).sort({ triggeredAt: -1 }).exec();
    }
    async findByDevice(deviceId) {
        return this.alertModel.find({ deviceId }).sort({ triggeredAt: -1 }).exec();
    }
    async findBySeverity(severity) {
        return this.alertModel.find({ severity, status: 'active' }).exec();
    }
    async acknowledge(id) {
        return this.alertModel
            .findByIdAndUpdate(id, { status: 'acknowledged', acknowledgedAt: new Date() }, { new: true })
            .exec();
    }
    async getCounts() {
        const total = await this.alertModel.countDocuments({ status: 'active' });
        const critical = await this.alertModel.countDocuments({ severity: 'critical', status: 'active' });
        const warning = await this.alertModel.countDocuments({ severity: 'warning', status: 'active' });
        const info = await this.alertModel.countDocuments({ severity: 'info', status: 'active' });
        return { total, critical, warning, info };
    }
};
exports.AlertsService = AlertsService;
exports.AlertsService = AlertsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(alert_schema_1.Alert.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], AlertsService);
//# sourceMappingURL=alerts.service.js.map