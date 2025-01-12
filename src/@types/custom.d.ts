import { IUserPayload } from "@/domain/auth/models/userPayload.model";

declare module 'express' {
  interface Request {
    currentUser: IUserPayload
  }
}
