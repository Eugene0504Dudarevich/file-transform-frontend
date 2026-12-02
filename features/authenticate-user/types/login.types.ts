export type LoginResponse = {
  success: boolean;
  requiresConfirmation: boolean;
  attemptId?: string;
};
