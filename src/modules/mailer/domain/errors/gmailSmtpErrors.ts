import { HttpStatus } from '@nestjs/common'
import { Result, type UseCaseError } from '@shared/domain/core'

export namespace SmtpErrors {
  export class AuthenticationFailed extends Result<UseCaseError> {
    public constructor() {
      super(false, {
        message: 'Falha na autenticação. Verifique o usuário e senha.',
        statusCode: HttpStatus.UNAUTHORIZED,
        success: false
      })
    }
  }

  export class InvalidSender extends Result<UseCaseError> {
    public constructor() {
      super(false, {
        message: 'O endereço de remetente é inválido ou não autorizado.',
        statusCode: HttpStatus.BAD_REQUEST,
        success: false
      })
    }
  }

  export class InvalidRecipient extends Result<UseCaseError> {
    public constructor() {
      super(false, {
        message: 'O endereço do destinatário é inválido.',
        statusCode: HttpStatus.BAD_REQUEST,
        success: false
      })
    }
  }

  export class TooManyRecipients extends Result<UseCaseError> {
    public constructor() {
      super(false, {
        message: 'Muitos destinatários no mesmo email. Limite excedido.',
        statusCode: HttpStatus.BAD_REQUEST,
        success: false
      })
    }
  }

  export class MessageRejected extends Result<UseCaseError> {
    public constructor() {
      super(false, {
        message: 'A mensagem foi rejeitada pelo servidor de email.',
        statusCode: HttpStatus.FORBIDDEN,
        success: false
      })
    }
  }

  export class DailyLimitExceeded extends Result<UseCaseError> {
    public constructor() {
      super(false, {
        message: 'Limite diário de envio de emails excedido.',
        statusCode: HttpStatus.TOO_MANY_REQUESTS,
        success: false
      })
    }
  }

  export class QuotaExceeded extends Result<UseCaseError> {
    public constructor() {
      super(false, {
        message: 'Cota de envio de emails excedida.',
        statusCode: HttpStatus.TOO_MANY_REQUESTS,
        success: false
      })
    }
  }

  export class ServiceUnavailable extends Result<UseCaseError> {
    public constructor() {
      super(false, {
        message: 'O serviço SMTP do Gmail está indisponível no momento.',
        statusCode: HttpStatus.SERVICE_UNAVAILABLE,
        success: false
      })
    }
  }

  export class InvalidCredentials extends Result<UseCaseError> {
    public constructor() {
      super(false, {
        message: 'As credenciais fornecidas são inválidas.',
        statusCode: HttpStatus.UNAUTHORIZED,
        success: false
      })
    }
  }

  export class ConnectionTimeout extends Result<UseCaseError> {
    public constructor() {
      super(false, {
        message: 'Tempo limite para conexão ao servidor SMTP excedido.',
        statusCode: HttpStatus.GATEWAY_TIMEOUT,
        success: false
      })
    }
  }

  export class EmailSizeExceeded extends Result<UseCaseError> {
    public constructor() {
      super(false, {
        message: 'O tamanho do email excede o limite permitido.',
        statusCode: HttpStatus.BAD_REQUEST,
        success: false
      })
    }
  }

  export class InvalidAttachment extends Result<UseCaseError> {
    public constructor() {
      super(false, {
        message: 'Um ou mais anexos do email são inválidos.',
        statusCode: HttpStatus.BAD_REQUEST,
        success: false
      })
    }
  }

  export class SpamSuspicion extends Result<UseCaseError> {
    public constructor() {
      super(false, {
        message: 'A mensagem foi identificada como spam pelo servidor.',
        statusCode: HttpStatus.FORBIDDEN,
        success: false
      })
    }
  }

  export class BlockedSender extends Result<UseCaseError> {
    public constructor() {
      super(false, {
        message: 'O remetente foi bloqueado pelo servidor de email.',
        statusCode: HttpStatus.FORBIDDEN,
        success: false
      })
    }
  }

  export class UnsupportedAuthenticationMethod extends Result<UseCaseError> {
    public constructor() {
      super(false, {
        message: 'O método de autenticação usado não é suportado.',
        statusCode: HttpStatus.UNAUTHORIZED,
        success: false
      })
    }
  }

  export class UnknownError extends Result<UseCaseError> {
    public constructor() {
      super(false, {
        message:
          'Ocorreu um erro inesperado ao enviar o email. Por favor, tente novamente mais tarde.',
        statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
        success: false
      })
    }
  }
}

export type SmtpError =
  | SmtpErrors.AuthenticationFailed
  | SmtpErrors.InvalidSender
  | SmtpErrors.InvalidRecipient
  | SmtpErrors.TooManyRecipients
  | SmtpErrors.MessageRejected
  | SmtpErrors.DailyLimitExceeded
  | SmtpErrors.QuotaExceeded
  | SmtpErrors.ServiceUnavailable
  | SmtpErrors.InvalidCredentials
  | SmtpErrors.ConnectionTimeout
  | SmtpErrors.EmailSizeExceeded
  | SmtpErrors.InvalidAttachment
  | SmtpErrors.SpamSuspicion
  | SmtpErrors.BlockedSender
  | SmtpErrors.UnsupportedAuthenticationMethod
  | SmtpErrors.UnknownError
