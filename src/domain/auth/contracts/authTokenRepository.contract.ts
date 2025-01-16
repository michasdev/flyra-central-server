import { Injectable } from '@nestjs/common';
import { AuthTokenEntity } from '../entities/authTokenEntity';

@Injectable()
export abstract class AuthTokenRepositoryContract {
    abstract create(user: AuthTokenEntity): Promise<void>;
    abstract findById(id: string): Promise<AuthTokenEntity | null>;
    abstract findByToken(token: string): Promise<AuthTokenEntity | null>;
    abstract findByUserId(userId: string): Promise<AuthTokenEntity | null>;
    abstract update(user: AuthTokenEntity): Promise<void>;
}