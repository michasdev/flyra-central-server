import { Controller, Get } from '@nestjs/common'
import {
  HealthCheck,
  HealthCheckService,
  HealthIndicatorResult,
  MemoryHealthIndicator,
} from '@nestjs/terminus'
import psTree from 'ps-tree'

@Controller('diagnostics/health')
export class HealthController {
  public constructor(
    private readonly health: HealthCheckService,
    private readonly memoryIndicator: MemoryHealthIndicator,
  ) {}

  @Get()
  @HealthCheck()
  public check() {
    return this.health.check([
      async () =>
        this.memoryIndicator.checkRSS('memory_rss', 8 * 1024 * 1024 * 1024),
      async () =>
        this.memoryIndicator.checkHeap('memory_heap', 7.5 * 1024 * 1024 * 1024),
      async () => this.checkNodeProcesses(),
    ])
  }

  private async checkNodeProcesses(): Promise<HealthIndicatorResult> {
    const currentProcess = process.pid

    const childrenProcesses = await new Promise((resolve, reject) => {
      psTree(currentProcess, (err, children) => {
        if (err) {
          return reject(err)
        }
        resolve(children)
      })
    })

    return {
      node_process: {
        status: 'up',
        node_current_pid: currentProcess,
        children: childrenProcesses,
      },
    }
  }
}
