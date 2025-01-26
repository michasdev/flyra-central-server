import { IsEmail, IsNotEmpty, IsString } from "class-validator";


export class SendLoginCodeDTO {
    @IsString()
    @IsEmail()
    @IsNotEmpty()
    email: string
}