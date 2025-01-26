import { Injectable } from '@nestjs/common';
import { VerificationCodeEntity, VerificationCodeType } from '@auth/domain/entities/verificationCodeEntity';

@Injectable()
export abstract class VerificationCodeRepositoryContract {
    abstract create(verificationCode: VerificationCodeEntity): Promise<void>;
    abstract findById(id: string): Promise<VerificationCodeEntity | null>;
    abstract findByCode(code: string, type: VerificationCodeType, userId?: string): Promise<VerificationCodeEntity | null>;
    abstract findByUserId(userId: string, type: VerificationCodeType): Promise<VerificationCodeEntity | null>;
    abstract findByNotExpired(userId: string, type: VerificationCodeType): Promise<VerificationCodeEntity | null>;
    abstract update(verificationCode: VerificationCodeEntity): Promise<void>;
    abstract deleteExpired(): Promise<number>;
}