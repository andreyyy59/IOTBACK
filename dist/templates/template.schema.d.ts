import { Document } from 'mongoose';
export type TemplateDocument = Template & Document;
export declare class VariableDefinition {
    key: string;
    name: string;
    unit: string;
    icon: string;
    minSimulation?: number;
    maxSimulation?: number;
}
export declare class Template {
    name: string;
    description: string;
    variables: VariableDefinition[];
}
export declare const TemplateSchema: import("mongoose").Schema<Template, import("mongoose").Model<Template, any, any, any, any, any, Template>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Template, Document<unknown, {}, Template, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Template & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    name?: import("mongoose").SchemaDefinitionProperty<string, Template, Document<unknown, {}, Template, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Template & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string, Template, Document<unknown, {}, Template, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Template & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    variables?: import("mongoose").SchemaDefinitionProperty<VariableDefinition[], Template, Document<unknown, {}, Template, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Template & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Template>;
