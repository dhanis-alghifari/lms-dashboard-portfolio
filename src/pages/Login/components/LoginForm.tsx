import { clearUserSession, verifySession } from '@/services/session';
import { Form } from 'radix-ui';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Navigate } from 'react-router';

import { Icon } from '@/components/icons';
import { useLogin } from '@/pages/Login/hooks/useLogin';
import { loginSchema, type LoginSchemaType } from '../schema/login.schema';
import { DEMO_LOGIN, LOGIN_REDIRECT_PATH } from '@/pages/Login/constants/login.constants';
import { isApiMode } from '@/services/dataSource';

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  const { login, status, message, configured } = useLogin();

  const { register, handleSubmit, reset, formState } = useForm<LoginSchemaType>({
    resolver: zodResolver(loginSchema),
    shouldUnregister: true,
    defaultValues: isApiMode ? undefined : DEMO_LOGIN,
  });

  const isPending = status === 'checking';
  if (status === 'authenticated') return <Navigate replace to={LOGIN_REDIRECT_PATH} />;
  const blocked = status === 'failed' || status === 'denied';
  return (
    <section className="text-foreground grid place-items-center">
      <div className="border-line relative flex min-h-78 w-full max-w-100 flex-col gap-5 rounded-xl border p-6">
        <h1 className="mb-3 text-center text-2xl/8 font-semibold tracking-[-0.6px]">Sign In</h1>
        {!configured && (
          <p role="alert">
            Set up Firebase Web and the API URL in .env.local following the README, then restart or
            rebuild.
          </p>
        )}
        {blocked ? (
          <div className="flex gap-4">
            {status === 'failed' && (
              <button className="underline" onClick={() => void verifySession()}>
                Try again
              </button>
            )}
            <button
              className="underline"
              onClick={() => {
                reset();
                void clearUserSession();
              }}
            >
              Change account
            </button>
          </div>
        ) : (
          <Form.Root noValidate className="flex flex-col gap-5" onSubmit={handleSubmit(login)}>
            <Form.Field name="email" className="flex flex-col gap-3.5">
              <Form.Label className="text-sm leading-3.5 font-medium">Email</Form.Label>
              <Form.Control asChild>
                <input
                  {...register('email')}
                  className="border-input bg-main placeholder:text-muted-foreground/80 shadow-soft h-8.5 w-full rounded-md border px-3 text-[13px]"
                  autoComplete="username"
                  type="email"
                  placeholder="Enter your email"
                />
              </Form.Control>

              {formState.errors.email && (
                <Form.Message className="text-error text-xs">
                  {formState.errors.email.message}
                </Form.Message>
              )}
            </Form.Field>

            <Form.Field name="password" className="flex flex-col gap-3.5">
              <Form.Label className="text-sm leading-3.5 font-medium">Password</Form.Label>
              <div className="relative w-full">
                <Form.Control asChild>
                  <input
                    {...register('password')}
                    className="border-input bg-main placeholder:text-muted-foreground/80 shadow-soft h-8.5 w-full rounded-md border px-3 pr-10 text-[13px]"
                    autoComplete="current-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                  />
                </Form.Control>
                <button
                  className="text-muted-foreground hover:text-foreground absolute top-1/2 right-1.5 flex h-7 w-7 -translate-y-1/2 items-center justify-center transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  type="button"
                  onClick={() => setShowPassword((showPassword) => !showPassword)}
                >
                  {showPassword ? <Icon.EyeClose /> : <Icon.EyeOpen />}
                </button>
              </div>

              {formState.errors.password && (
                <Form.Message className="text-error text-xs">
                  {formState.errors.password.message}
                </Form.Message>
              )}
            </Form.Field>

            <Form.Submit asChild>
              <button
                type="submit"
                disabled={isPending || !configured}
                className="bg-primary text-primary-foreground hover:bg-primary-hover shadow-soft h-8.5 w-full cursor-pointer rounded-md text-[13px] font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isPending ? 'Loading...' : 'Sign In'}
              </button>
            </Form.Submit>
          </Form.Root>
        )}
        {message && (
          <div
            role="alert"
            className="border-error/50 bg-error/10 text-error rounded-md border p-3 text-xs"
          >
            {message}
          </div>
        )}
        {!isApiMode && (
          <p className="text-muted-foreground absolute inset-x-0 top-full mt-4 text-center text-xs">
            Demo with sample data. The form is filled in, just select Sign In.
          </p>
        )}
      </div>
    </section>
  );
}
