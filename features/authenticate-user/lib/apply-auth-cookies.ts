import { cookies } from 'next/headers';
import { parse } from 'set-cookie-parser';

export const applyAuthCookies = async (
  setCookieHeaders: string | string[] | undefined,
): Promise<void> => {
  if (!setCookieHeaders?.length) {
    throw new Error('Authentication cookies were not returned by the API.');
  }

  const cookieStore = await cookies();
  const parsedCookies = parse(setCookieHeaders);

  for (const cookie of parsedCookies) {
    cookieStore.set(cookie.name, cookie.value, {
      httpOnly: cookie.httpOnly,
      secure: cookie.secure,
      sameSite: cookie.sameSite as 'strict' | 'lax' | 'none' | undefined,
      path: cookie.path,
      domain: cookie.domain,
      maxAge: cookie.maxAge,
      expires: cookie.expires,
    });
  }
};
