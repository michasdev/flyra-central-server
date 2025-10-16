export class UploadAlertImageCommand {
  constructor(
    public readonly imageBase64: string,
    public readonly time: Date,
  ) {}
}
