import { Document, Schema as MongooseSchema } from 'mongoose';
export type WidgetDocument = Widget & Document;
export declare class Widget {
    title: string;
    chartType: string;
    deviceId: string;
    variable: string;
    hoursRange: number;
    order: number;
    size: string;
    config: Record<string, any>;
}
export declare const WidgetSchema: MongooseSchema<Widget, import("mongoose").Model<Widget, any, any, any, any, any, Widget>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Widget, Document<unknown, {}, Widget, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Widget & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    title?: import("mongoose").SchemaDefinitionProperty<string, Widget, Document<unknown, {}, Widget, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Widget & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    chartType?: import("mongoose").SchemaDefinitionProperty<string, Widget, Document<unknown, {}, Widget, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Widget & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    deviceId?: import("mongoose").SchemaDefinitionProperty<string, Widget, Document<unknown, {}, Widget, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Widget & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    variable?: import("mongoose").SchemaDefinitionProperty<string, Widget, Document<unknown, {}, Widget, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Widget & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    hoursRange?: import("mongoose").SchemaDefinitionProperty<number, Widget, Document<unknown, {}, Widget, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Widget & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    order?: import("mongoose").SchemaDefinitionProperty<number, Widget, Document<unknown, {}, Widget, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Widget & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    size?: import("mongoose").SchemaDefinitionProperty<string, Widget, Document<unknown, {}, Widget, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Widget & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    config?: import("mongoose").SchemaDefinitionProperty<Record<string, any>, Widget, Document<unknown, {}, Widget, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Widget & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Widget>;
