import { randomUUID } from 'node:crypto'

type TAcceptFiles =
  | 'PNG'
  | 'JPG'
  | 'JPEG'
  | 'MP4'
  | 'OGG'
  | 'GIF'
  | 'PDF'
  | 'TIFF'
  | 'TIF'
  | 'WEBP'

export class FileValidator {
  #isValidFile: boolean = false
  #fileName: string = ''
  #fileExtension: string = ''

  private constructor(
    private readonly file: Buffer,
    private readonly mimeType: string,
  ) {}

  public get isValid(): boolean {
    return this.#isValidFile
  }
  public get bufferPicture(): Buffer {
    return this.file
  }
  public get fileName(): string {
    return this.#fileName
  }
  public get fileExtension(): string {
    return this.#fileExtension
  }

  public validate(acceptType: TAcceptFiles[]) {
    const extension = this.mimeType.split('/')[1]

    if (!acceptType.includes(extension.toUpperCase() as TAcceptFiles)) {
      this.#isValidFile = false
    } else {
      this.#isValidFile = true
    }

    return {
      getName: this.getName.bind(this),
    }
  }

  private getName(existName?: string) {
    if (existName) {
      this.#fileName = existName
    }

    const ext = this.mimeType.split('/')[1]
    this.#fileExtension = ext
    this.#fileName = `${randomUUID()}.${ext}`

    return {
      size: this.size.bind(this),
    }
  }

  private size(maxMB: number): this {
    const size = Buffer.byteLength(this.file)
    const calculatedInMB = size / 1000000

    if (calculatedInMB < 1) return this

    if (calculatedInMB > maxMB) this.#isValidFile = false

    return this
  }

  public static extract(file: Buffer, mimeType: string): FileValidator {
    return new FileValidator(file, mimeType)
  }
}
