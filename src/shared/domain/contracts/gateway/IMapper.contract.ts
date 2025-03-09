/**
 * `TargetPersistence` as Entity to persist on database and
 * `DomainAggreate` as Aggregate entity from domain
 * @method toPersistence receives a `DomainAggreate` target and transform it on `TargetPersistence`
 * @method toDomain receives a `TargetPersistence` target and transform it on `DomainAggreate`
 *
 */
export interface IMapperContract<targetEntity, DomainAggreate> {
  toPersistence: (target: DomainAggreate, generetedId?: number) => targetEntity
  toDomain: (target: targetEntity) => DomainAggreate
}

export interface IDAOMapperContract<targetEntity, DomainAggreate> {
  toDomain: (target: targetEntity) => DomainAggreate
}
