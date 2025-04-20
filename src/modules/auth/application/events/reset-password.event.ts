export class ResetPasswordEvent {
  constructor(
    public readonly userId: string,
    public readonly email: string,
    public readonly resetLink: string,
  ) {}
}
