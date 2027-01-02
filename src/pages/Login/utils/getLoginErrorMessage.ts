const INVALID_ACCOUNT_CODES = [
  'auth/invalid-credential',
  'auth/wrong-password',
  'auth/user-not-found',
  'auth/invalid-email',
];

export function getLoginErrorMessage(error: Error) {
  if (INVALID_ACCOUNT_CODES.some((code) => error.message.includes(code))) {
    return 'Incorrect email or password.';
  }
  if (error.message.includes('auth/too-many-requests')) {
    return 'Too many attempts. Please try again later.';
  }
  if (error.message.includes('auth/network-request-failed')) {
    return 'Check your connection and try again.';
  }
  return 'Sign-in failed. Please try again.';
}
