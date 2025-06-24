import { Inject } from '@nestjs/common'
import { QueryHandler, IQueryHandler } from '@nestjs/cqrs'

import { CachedBroadcastQuery } from '@drone/application/queries/cached-broadcast.query'
import { CacheService } from '@drone/infra/cache/cache.service'

@QueryHandler(CachedBroadcastQuery)
export class CachedBroadcastHandler
  implements IQueryHandler<CachedBroadcastQuery>
{
  constructor(
    @Inject(CacheService.PROVIDER)
    private readonly cacheService: CacheService,
  ) {}

  async execute() {
    const cachedMessages = this.cacheService.getCachedMessages()
    return cachedMessages
  }
}
