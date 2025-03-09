export interface IDomainEventContract {
  dateTimeOccurred: Date
  getAggregateId: () => string
}
