import { Role } from "@/shared/constants/enums/rolesEnum";

export interface IUserPayload {
    sub: string;
    email: string;
    name: string;
    organizationId: string;
    role: Role;
    createdAt: Date;
}