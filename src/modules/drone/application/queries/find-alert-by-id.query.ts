export class FindAlertByIdQuery {
  constructor(public readonly id: string) {}
}

export class ListAlertsQuery {
  constructor(public readonly limit?: number) {}
}
