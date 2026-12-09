export type RegistrationResponse = {
  success: boolean;
  requiresConfirmation: boolean;
  user?: {
    id: string;
    email: string;
    createdAt: string;
  };
};

export type VerifyRegistrationResponse = {
  success: boolean;
};
