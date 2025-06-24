import { ERoles } from '@user/domain/enums/roles.enum'

interface IsAuthorizedParams {
  currentRole: ERoles
  requiredRole: ERoles
}

export class AccessControlService {
  private hierarchies: Array<Map<string, number>> = []
  private priority: number = 1

  constructor() {
    this.buildRoles([
      ERoles.ORG_OBSERVER,
      ERoles.ORG_OBSERVER,
      ERoles.ORG_ADMIN,
    ])
    this.buildRoles([ERoles.ORG_ADMIN, ERoles.SYSTEM_ADMIN])
  }

  /**
   * The buildRoles method allows for creating a role hierarchy between specified set of roles.
   * Roles have to be specified from least privileged user to the most priviliged one
   * @param roles Array that contains list of roles
   */
  private buildRoles(roles: ERoles[]) {
    const hierarchy: Map<string, number> = new Map()
    roles.forEach((role) => {
      hierarchy.set(role, this.priority)
      this.priority++
    })
    this.hierarchies.push(hierarchy)
  }

  public isAuthorized({ currentRole, requiredRole }: IsAuthorizedParams) {
    for (let hierarchy of this.hierarchies) {
      const priority = hierarchy.get(currentRole)
      const requiredPriority = hierarchy.get(requiredRole)
      if (priority && requiredPriority && priority >= requiredPriority) {
        return true
      }
    }
    return false
  }
}

export namespace AccessControlService {
  export const PROVIDER = Symbol('AccessControlService')
}
