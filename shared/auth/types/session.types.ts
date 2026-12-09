export type Session =
  | { status: 'authenticated' }
  | { status: 'unauthenticated' }
  | { status: 'unavailable' };
