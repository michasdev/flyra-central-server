import { Controller, Post } from "@nestjs/common";

@Controller('auth')
export default class ResetPasswordController {
    constructor() {}

    @Post('sendResetPasswordCode')
    async sendResetPasswordCode() {
        return 'sendResetPasswordCode'
    }
}