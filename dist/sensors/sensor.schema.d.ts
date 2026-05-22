import { Document } from 'mongoose';
export type SensorDocument = Sensor & Document;
export declare class Sensor {
    name: string;
    sensorId: string;
    type: string;
    unit: string;
    deviceId: string;
    status: string;
    minValue: number;
    maxValue: number;
}
export declare const SensorSchema: import("mongoose").Schema<Sensor, import("mongoose").Model<Sensor, any, any, any, any, any, Sensor>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Sensor, Document<unknown, {}, Sensor, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Sensor & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    name?: import("mongoose").SchemaDefinitionProperty<string, Sensor, Document<unknown, {}, Sensor, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Sensor & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    sensorId?: import("mongoose").SchemaDefinitionProperty<string, Sensor, Document<unknown, {}, Sensor, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Sensor & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    type?: import("mongoose").SchemaDefinitionProperty<string, Sensor, Document<unknown, {}, Sensor, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Sensor & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    unit?: import("mongoose").SchemaDefinitionProperty<string, Sensor, Document<unknown, {}, Sensor, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Sensor & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    deviceId?: import("mongoose").SchemaDefinitionProperty<string, Sensor, Document<unknown, {}, Sensor, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Sensor & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<string, Sensor, Document<unknown, {}, Sensor, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Sensor & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    minValue?: import("mongoose").SchemaDefinitionProperty<number, Sensor, Document<unknown, {}, Sensor, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Sensor & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    maxValue?: import("mongoose").SchemaDefinitionProperty<number, Sensor, Document<unknown, {}, Sensor, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Sensor & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Sensor>;
