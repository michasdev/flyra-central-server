import { IUserPayload } from "@/modules/auth/domain/models/userPayload.model";

declare module 'express' {
  interface Request {
    currentUser: IUserPayload
  }
}
