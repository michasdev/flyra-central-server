export abstract class BaseDomainEntity {
  public constructor(
    public createdAt?: Date | null | undefined,
    public updatedAt?: Date | null | undefined,
    public isDeleted?: boolean,
    public deletedAt?: Date | null | undefined,
  ) {
    this.createdAt = createdAt ?? new Date()
    this.updatedAt = updatedAt ?? new Date()
    this.isDeleted = isDeleted ?? false
    this.deletedAt = isDeleted ? deletedAt : null
  }
}
