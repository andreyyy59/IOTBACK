import mongoose, { Document } from 'mongoose';
export type TelemetryDocument = Telemetry & Document;
export declare class Telemetry {
    deviceId: string;
    sensorId: string;
    variable: string;
    value: number | boolean | string;
    timestamp: Date;
    location?: string;
}
export declare const TelemetrySchema: mongoose.Schema<Telemetry, mongoose.Model<Telemetry, any, any, any, any, any, Telemetry>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Telemetry, mongoose.Document<unknown, {}, Telemetry, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<Telemetry & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    deviceId?: mongoose.SchemaDefinitionProperty<string, Telemetry, mongoose.Document<unknown, {}, Telemetry, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Telemetry & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    sensorId?: mongoose.SchemaDefinitionProperty<string, Telemetry, mongoose.Document<unknown, {}, Telemetry, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Telemetry & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    variable?: mongoose.SchemaDefinitionProperty<string, Telemetry, mongoose.Document<unknown, {}, Telemetry, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Telemetry & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    value?: mongoose.SchemaDefinitionProperty<string | number | boolean, Telemetry, mongoose.Document<unknown, {}, Telemetry, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Telemetry & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    timestamp?: mongoose.SchemaDefinitionProperty<Date, Telemetry, mongoose.Document<unknown, {}, Telemetry, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Telemetry & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    location?: mongoose.SchemaDefinitionProperty<string | undefined, Telemetry, mongoose.Document<unknown, {}, Telemetry, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Telemetry & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Telemetry>;
