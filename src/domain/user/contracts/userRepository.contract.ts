import { Injectable } from '@nestjs/common';
import { UserEntity } from '../entities/userEntity';

@Injectable()
export abstract class UserRepositoryContract {
    abstract create(user: UserEntity): Promise<void>;
    abstract findByEmail(email: string): Promise<UserEntity | null>;
    abstract findById(id: string): Promise<UserEntity | null>;
    abstract update(user: UserEntity): Promise<void>;
}