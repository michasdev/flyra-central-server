import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { Document } from 'mongoose'

export type LogsDocument = LogsDB & Document

@Schema({
  autoCreate: true,
  autoIndex: true,
  collection: 'logs',
  timestamps: false,
  versionKey: false,
  suppressReservedKeysWarning: true,
  id: false,
})
export class LogsDB {
  @Prop({ required: true, immutable: true, index: true, unique: true })
  public id!: string

  @Prop({ required: true, immutable: true, index: true })
  public runner!: string

  @Prop({ required: true, type: String, immutable: true, index: true })
  public startTime!: string

  @Prop({ required: false, type: String, index: true })
  public totalTime?: string

  @Prop({ required: false, default: null, type: String })
  public endTime?: string | null

  @Prop({ required: true, default: 0, type: Number })
  public totalData!: number

  @Prop({ required: true, default: 0, type: String })
  public onMachine!: string

  @Prop({ required: true, default: 0, type: Number })
  public successful!: number

  @Prop({ required: true, default: 0, type: Number })
  public failed!: number

  @Prop({ type: [String], default: [], Type: Array })
  public errorMessages!: string[]
}

export const LogsSchema = SchemaFactory.createForClass(LogsDB)
