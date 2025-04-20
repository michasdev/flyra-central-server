import { SetMetadata } from '@nestjs/common'

import { ERoles } from '@user/domain/enums/roles.enum'
export const ROLE_KEY = 'role'

export const Roles = (...role: ERoles[]) => SetMetadata(ROLE_KEY, role)
