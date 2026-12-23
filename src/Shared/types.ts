/** `T` without the falsy values that can be told apart in the type system. */
export type Truthy<T> = Exclude<T, false | null | undefined | 0 | ''>
