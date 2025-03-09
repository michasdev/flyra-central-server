import { CallHandler, ExecutionContext, NestInterceptor } from '@nestjs/common'
import { FastifyReply } from 'fastify'
import { Observable } from 'rxjs'
import { map } from 'rxjs/operators'

export class SecurityHeadersInterceptor implements NestInterceptor {
  public intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<any> {
    return next.handle().pipe(
      map((data) => {
        const response = context.switchToHttp().getResponse<FastifyReply>()
        response.header('Content-Security-Policy', "default-src 'self'")
        response.header('X-Content-Type-Options', 'nosniff')
        response.header('Content-Type', 'application/json')
        response.header(
          'Strict-Transport-Security',
          'max-age=31536000; includeSubDomains',
        )
        response.header('X-Frame-Options', 'SAMEORIGIN')
        response.header('X-XSS-Protection', '1; mode=block')
        response.header('Referrer-Policy', 'no-referrer-when-downgrade')
        response.header('Feature-Policy', "microphone 'none'; camera 'none'")
        response.header('Permissions-Policy', 'microphone=(), camera=()')
        response.header('Expect-CT', 'max-age=86400, enforce')
        response.header(
          'Content-Security-Policy-Report-Only',
          "default-src 'self'; report-uri /csp-report",
        )
        return data
      }),
    )
  }
}
