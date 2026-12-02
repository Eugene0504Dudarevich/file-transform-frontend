export const getLoginErrorMessage = (error?: string): string | undefined => {
  switch (error) {
    case 'auth-failed':
      return 'Invalid email or password';
    case 'service-unavailable':
      return 'Unable to connect to the server. Please try again.';
    case 'login-failed':
      return 'Something went wrong while signing in. Please try again.';
    default:
      return undefined;
  }
};

export const getVerificationErrorMessage = (error: string): string => {
  switch (error) {
    case 'invalid-code':
      return 'The verification code is invalid or has expired. Please try again.';
    case 'attempt-not-found':
      return 'This verification request could not be found. Please sign in again.';
    case 'invalid-input':
      return 'Please enter a valid six-digit verification code.';
    case 'service-unavailable':
      return 'Unable to connect to the server. Please try again.';
    case 'auth-failed':
      return 'Your authentication session is no longer valid. Please sign in again.';
    default:
      return 'Something went wrong while verifying your login. Please try again.';
  }
};
