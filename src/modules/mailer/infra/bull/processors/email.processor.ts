import { Processor } from '@nestjs/bull'

@Processor('emailSending')
export class EmailProcessor {}
