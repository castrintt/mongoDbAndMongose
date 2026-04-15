import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

@Schema({ collection: 'product' })
export class ProductSchemaModel {
    @Prop({ required: true })
    name: string;

    @Prop({ required: true })
    price: number;

    @Prop({ default: Date.now })
    createdAt: Date;


    @Prop({ default: Date.now })
    updatedAt: Date;
}

export const ProductSchemaSchema = SchemaFactory.createForClass(ProductSchemaModel);