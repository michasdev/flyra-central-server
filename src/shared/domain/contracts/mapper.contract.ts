/**
 * `TargetPrismaPersistence` as Entity to persist on database and
 * `DomainEntity` as Aggregate entity from domain
 * @method toPersistence receives a `DomainEntity` target and transform it on `TargetPrismaPersistence`
 * @method toDomain receives a `TargetPrismaPersistence` target and transform it on `DomainEntity`
 *
 */
export abstract class MapperContract {
  static toPersistence<TargetPrismaPersistence, DomainEntity>(target: DomainEntity): TargetPrismaPersistence {
    throw new Error("Method not implemented.");
  }

  static toDomain<TargetPrismaPersistence, DomainEntity>(target: TargetPrismaPersistence): DomainEntity {
    throw new Error("Method not implemented.");
  }
}
