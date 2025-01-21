import { Injectable } from '@nestjs/common';
import { AuthTokenEntity } from '@auth/domain/entities/authTokenEntity';

@Injectable()
export abstract class AuthTokenRepositoryContract {
    abstract create(authToken: AuthTokenEntity): Promise<void>;
    abstract findById(id: string): Promise<AuthTokenEntity | null>;
    abstract findByToken(token: string): Promise<AuthTokenEntity | null>;
    abstract findByUserId(userId: string): Promise<AuthTokenEntity | null>;
    abstract update(authToken: AuthTokenEntity): Promise<void>;
    abstract deleteExpiredTokens(): Promise<number>;
}