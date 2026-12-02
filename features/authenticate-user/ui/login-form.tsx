import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { loginAction } from '../lib';

export const LoginForm = () => (
  <form action={loginAction} className="flex flex-col gap-5">
    <Input
      required
      label="Email address"
      name="email"
      type="email"
      placeholder="you@example.com"
      autoComplete="email"
    />
    <Input
      required
      id="login-password"
      label="Password"
      labelAction={
        <a
          href="/forgot-password"
          className="text-sm font-medium text-brand-primary transition-colors hover:text-brand-navy"
        >
          Forgot password?
        </a>
      }
      name="password"
      type="password"
      minLength={8}
      placeholder="Enter your password"
      autoComplete="current-password"
    />
    <Button type="submit">Sign in</Button>
  </form>
);
