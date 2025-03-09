export type DeepReadOnly<T> = {
  readonly [key in keyof T]: DeepReadOnly<T[key]>
}
export type DeepMutable<T> = { -readonly [key in keyof T]: DeepMutable<T[key]> }
export type Omit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>
export type DeepKeepMutable<T, K extends keyof T> = DeepReadOnly<Omit<T, K>> &
  DeepMutable<Pick<T, K>>
