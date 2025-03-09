export abstract class LoggerRoot {
  public abstract log (message: string): void
  public abstract warn (message: string): void
  public abstract error (message: string, error: any): void
  public abstract info (message: string): void
  public abstract debug (message: string): void
}
