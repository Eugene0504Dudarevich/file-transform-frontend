type JwtPayload = {
  sub?: unknown;
};

export const getTokenSubject = (token: string | undefined): string | null => {
  if (!token) return null;

  try {
    const [, encodedPayload] = token.split('.');

    if (!encodedPayload) return null;

    const payload = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8'),
    ) as JwtPayload;

    return typeof payload.sub === 'string' && payload.sub.length
      ? payload.sub
      : null;
  } catch {
    return null;
  }
};
