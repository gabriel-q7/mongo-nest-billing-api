import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type OrganizationDocument = HydratedDocument<Organization>;

@Schema({ timestamps: true })
export class Organization {
  @Prop({ required: true, trim: true })
  name!: string;

  // Simple starter: "active", "trial", "suspended"
  @Prop({ default: 'trial' })
  status!: string;
}

export const OrganizationSchema = SchemaFactory.createForClass(Organization);

// Helpful indexes as you scale:
OrganizationSchema.index({ name: 1 }, { unique: true });
