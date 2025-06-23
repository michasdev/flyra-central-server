import { BroadcastMessageEntity } from '@drone/domain/entities/broadcast-message.entity'

export type TCachedMessages = {
  [K in BroadcastMessageEntity['topic']]?: BroadcastMessageEntity
}

export class CacheService {
  private topicCache: TCachedMessages = {}

  cacheMessage(
    topic: BroadcastMessageEntity['topic'],
    message: BroadcastMessageEntity,
  ) {
    this.topicCache[topic] = message
  }

  getCachedMessages(): TCachedMessages {
    return this.topicCache
  }
}

export namespace CacheService {
  export const PROVIDER = Symbol('CacheService')
}
