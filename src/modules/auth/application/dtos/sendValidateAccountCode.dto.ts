import { IsEmail, IsNotEmpty, IsString } from "class-validator";


export class SendValidateAccountCodeDTO {
    @IsString()
    @IsEmail()
    @IsNotEmpty()
    email: string
}