import { SetMetadata } from '@nestjs/common'

export const ResponseProtocol = (message: string) => SetMetadata('CUSTOM_RESPONSE_MESSAGE', message)