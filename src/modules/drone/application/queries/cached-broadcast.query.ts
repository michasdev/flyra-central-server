import { Query } from '@nestjs/cqrs'

import { TCachedMessages } from '@drone/infra/cache/cache.service'

export class CachedBroadcastQuery extends Query<TCachedMessages | null> {
  constructor() {
    super()
  }
}
