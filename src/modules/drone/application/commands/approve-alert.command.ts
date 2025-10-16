export class ApproveAlertCommand {
  constructor(
    public readonly alertId: string,
    public readonly approvedBy: string,
  ) {}
}
