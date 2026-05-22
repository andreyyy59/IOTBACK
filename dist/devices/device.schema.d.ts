import { Document, Schema as MongooseSchema } from 'mongoose';
export type DeviceDocument = Device & Document;
export declare enum DeviceTemplate {
    TECHNICAL_ROOM = "Technical Room Monitor",
    LOCKER_ROOM = "Locker Room Monitor",
    GATE_ACCESS = "Gate Access Monitor",
    STAND = "Stand Monitor",
    FIELD = "Field Monitor"
}
export interface VariableDefinition {
    key: string;
    name: string;
    unit: string;
    icon: string;
    min?: number;
    max?: number;
    warningThreshold?: number;
    criticalThreshold?: number;
    isBoolean?: boolean;
    isTimestamp?: boolean;
}
export declare const TEMPLATE_VARIABLES: Record<DeviceTemplate, VariableDefinition[]>;
export declare class Device {
    name: string;
    deviceId: string;
    template: MongooseSchema.Types.ObjectId | any;
    status: string;
    location: string;
    zones: string[];
    currentValues: Record<string, number | boolean | string>;
    lastConnected: Date;
    lastUpdated: Date;
}
export declare const DeviceSchema: MongooseSchema<Device, import("mongoose").Model<Device, any, any, any, any, any, Device>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Device, Document<unknown, {}, Device, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Device & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    name?: import("mongoose").SchemaDefinitionProperty<string, Device, Document<unknown, {}, Device, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Device & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    deviceId?: import("mongoose").SchemaDefinitionProperty<string, Device, Document<unknown, {}, Device, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Device & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    template?: import("mongoose").SchemaDefinitionProperty<any, Device, Document<unknown, {}, Device, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Device & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<string, Device, Document<unknown, {}, Device, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Device & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    location?: import("mongoose").SchemaDefinitionProperty<string, Device, Document<unknown, {}, Device, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Device & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    zones?: import("mongoose").SchemaDefinitionProperty<string[], Device, Document<unknown, {}, Device, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Device & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    currentValues?: import("mongoose").SchemaDefinitionProperty<Record<string, string | number | boolean>, Device, Document<unknown, {}, Device, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Device & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    lastConnected?: import("mongoose").SchemaDefinitionProperty<Date, Device, Document<unknown, {}, Device, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Device & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    lastUpdated?: import("mongoose").SchemaDefinitionProperty<Date, Device, Document<unknown, {}, Device, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Device & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Device>;
