import { ERoles } from '@user/domain/enums/roles.enum'

export type TJwtUserDTO = {
  sub: string
  email: string
  name: string
  organizationId: string
  role: ERoles
  createdAt: Date
}
