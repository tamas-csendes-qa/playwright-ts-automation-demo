import rawUsers from './users.json';
import type { User } from './user.types'

export const users =
  rawUsers satisfies Record<string, User>;