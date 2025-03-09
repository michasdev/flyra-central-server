export abstract class ILoggerContract {
  public static PROVIDER = Symbol('LoggerContract')

  public abstract register (domainName: string): void
  public abstract warn (message: string): void
  public abstract error (message: string): void
  public abstract info (message: string): void
}
