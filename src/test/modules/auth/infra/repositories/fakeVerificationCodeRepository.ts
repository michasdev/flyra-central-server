import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verificationCodeRepository.contract';
import { VerificationCodeEntity } from '@auth/domain/entities/verificationCodeEntity';
import { VerificationCodeType } from '@prisma/client';

export class FakeVerificationCodeRepository
  implements VerificationCodeRepositoryContract
{
  private verificationCodes: VerificationCodeEntity[] = [];

  async create(verificationCode: VerificationCodeEntity): Promise<void> {
    this.verificationCodes.push(verificationCode);
  }

  async findByCode(
    code: string,
    type: VerificationCodeType,
    userId?: string
  ): Promise<VerificationCodeEntity | null> {
    return (
      this.verificationCodes.find(
        (vc) =>
          vc.code === code &&
          vc.type === type &&
          (userId ? vc.userId === userId : true)
      ) || null
    );
  }

  async findByUserId(
    userId: string,
    type: VerificationCodeType
  ): Promise<VerificationCodeEntity | null> {
    return (
      this.verificationCodes.find(
        (vc) => vc.userId === userId && vc.type === type
      ) || null
    );
  }

  async findById(id: string): Promise<VerificationCodeEntity | null> {
    return this.verificationCodes.find((vc) => vc.id === id) || null;
  }

  async findByNotExpired(
    userId: string,
    type: VerificationCodeType
  ): Promise<VerificationCodeEntity | null> {
    return (
      this.verificationCodes.find(
        (vc) =>
          vc.userId === userId &&
          vc.type === type &&
          new Date(vc.expiresAt) > new Date() &&
          !vc.used
      ) || null
    );
  }

  async update(verificationCode: VerificationCodeEntity): Promise<void> {
    const index = this.verificationCodes.findIndex(
      (vc) => vc.id === verificationCode.id
    );
    if (index !== -1) {
      this.verificationCodes[index] = verificationCode;
    }
  }

  async deleteExpired(): Promise<number> {
    const now = new Date();
    const initialLength = this.verificationCodes.length;

    this.verificationCodes = this.verificationCodes.filter(
      (vc) => new Date(vc.expiresAt) > now && !vc.used
    );

    return initialLength - this.verificationCodes.length;
  }
}
