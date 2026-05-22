import { Document } from 'mongoose';
export type AlertDocument = Alert & Document;
export declare class Alert {
    alertId: string;
    deviceId: string;
    sensorId: string;
    type: string;
    severity: 'info' | 'warning' | 'critical';
    message: string;
    value: number;
    threshold: number;
    status: string;
    triggeredAt: Date;
    acknowledgedAt?: Date;
}
export declare const AlertSchema: import("mongoose").Schema<Alert, import("mongoose").Model<Alert, any, any, any, any, any, Alert>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Alert, Document<unknown, {}, Alert, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Alert & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    alertId?: import("mongoose").SchemaDefinitionProperty<string, Alert, Document<unknown, {}, Alert, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Alert & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    deviceId?: import("mongoose").SchemaDefinitionProperty<string, Alert, Document<unknown, {}, Alert, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Alert & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    sensorId?: import("mongoose").SchemaDefinitionProperty<string, Alert, Document<unknown, {}, Alert, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Alert & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    type?: import("mongoose").SchemaDefinitionProperty<string, Alert, Document<unknown, {}, Alert, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Alert & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    severity?: import("mongoose").SchemaDefinitionProperty<"warning" | "critical" | "info", Alert, Document<unknown, {}, Alert, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Alert & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    message?: import("mongoose").SchemaDefinitionProperty<string, Alert, Document<unknown, {}, Alert, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Alert & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    value?: import("mongoose").SchemaDefinitionProperty<number, Alert, Document<unknown, {}, Alert, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Alert & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    threshold?: import("mongoose").SchemaDefinitionProperty<number, Alert, Document<unknown, {}, Alert, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Alert & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<string, Alert, Document<unknown, {}, Alert, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Alert & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    triggeredAt?: import("mongoose").SchemaDefinitionProperty<Date, Alert, Document<unknown, {}, Alert, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Alert & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    acknowledgedAt?: import("mongoose").SchemaDefinitionProperty<Date | undefined, Alert, Document<unknown, {}, Alert, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Alert & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Alert>;
