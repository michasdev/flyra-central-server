export class LoginCodeGeneratedEvent {
  constructor(
    public readonly userId: string,
    public readonly email: string,
    public readonly code: string,
  ) {}
}
