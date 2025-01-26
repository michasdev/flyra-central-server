import { VerificationCodeEntity, VerificationCodeType } from "@auth/domain/entities/verificationCodeEntity"


type Override = Partial<VerificationCodeEntity>

export const makeVerificationCode = ({ id, ...user }: Override): VerificationCodeEntity => {
  return new VerificationCodeEntity(
    {
        createdAt: new Date(),
        code: "000000",
        expiresAt: new Date(Date.now() + 1000 * 60 * 15),
        type: VerificationCodeType.EMAIL_VERIFICATION,
        used: false,
        userId: "fakeUserID",
      ...user
    },
    { id }
  )
}
