import { Inject } from '@nestjs/common'
import { QueryBus } from '@nestjs/cqrs'
import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets'
import { Server, Socket } from 'socket.io'

import { CachedBroadcastQuery } from '@drone/application/queries/cached-broadcast.query'
import { BroadcastMessageEntity } from '@drone/domain/entities/broadcast-message.entity'

@WebSocketGateway({ cors: { origin: '*' } })
export class BroadcastGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer() server!: Server
  private clients = new Set<string>()

  constructor(
    @Inject('QUERY_BUS')
    private readonly queryBus: QueryBus<CachedBroadcastQuery>,
  ) {}

  async handleConnection(client: Socket) {
    console.log('connection stablished', client.id)
    this.clients.add(client.id)
    const cachedMessages = await this.queryBus.execute(
      new CachedBroadcastQuery(),
    )
    for (const data of Object.values(cachedMessages || [])) {
      if (data) {
        client.emit('data', {
          topic: data.topic,
          data: data.data,
          createdAt: data.createdAt,
        })
      }
    }
  }

  handleDisconnect(client: Socket) {
    this.clients.delete(client.id)
  }

  broadcast(message: BroadcastMessageEntity): boolean {
    console.log(this.clients.size, this.clients)
    if (this.clients.size === 0) return false
    try {
      console.log('New Socketed', {
        topic: message.topic,
        data: message.data,
        createdAt: message.createdAt,
      })
      this.server.emit('data', {
        topic: message.topic,
        data: message.data,
        createdAt: message.createdAt,
      })
    } catch (err) {
      console.log('Websocket Error: ', err)
    } finally {
      console.log('Websocket sent')
    }
    return true
  }
}

export namespace BroadcastGateway {
  export const PROVIDER = Symbol('BroadcastGateway')
}
