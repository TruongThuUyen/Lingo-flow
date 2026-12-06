export const SERVER_ERROR_MESSAGES = {
  INTERNAL_SERVER_ERROR: 'Server has error.',
  UNEXPECTED_ERROR: 'An unexpected error occurred on the server.',
  NETWORK_ERROR: 'Cannot reach the server. Please try again.',
} as const;

export const CLIENT_ERROR_MESSAGE = {
  SESSION_EXPIRED: 'Your session expired. Please sign in again.',
} as const;
