export const getRegistrationErrorMessage = (
  error?: string,
): string | undefined => {
  switch (error) {
    case 'invalid-input':
      return 'Please check your email and password fields. Passwords must match.';
    case 'email-already-registered':
      return 'An account with this email address already exists.';
    case 'service-unavailable':
      return 'The authentication service is currently unavailable. Please try again.';
    case 'registration-failed':
      return 'We could not create your account. Please try again.';
    default:
      return undefined;
  }
};

export const getVerificationErrorMessage = (
  error?: string,
): string | undefined => {
  switch (error) {
    case 'invalid-input':
    case 'invalid-code':
      return 'The verification code is invalid or has expired. Please check the code and try again.';
    case 'user-not-found':
      return 'We could not find an account associated with this email address.';
    case 'already-verified':
      return 'This email address has already been verified. You can sign in.';
    case 'service-unavailable':
      return 'The authentication service is currently unavailable. Please try again.';
    case 'verification-failed':
      return 'We could not verify your email address. Please try again.';
    default:
      return undefined;
  }
};
