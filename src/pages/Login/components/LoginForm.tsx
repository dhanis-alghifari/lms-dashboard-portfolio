import { Form } from 'radix-ui';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router';

import { Icon } from '@/components/icons';
import { demoLogin, useLogin } from '@/pages/Login/hooks/useLogin';
import { loginSchema, type LoginSchemaType } from '../schema/login.schema';
import { LOGIN_REDIRECT_PATH } from '@/pages/Login/constants/login.constants';

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const { mutate: login, isPending, error } = useLogin();

  const { register, handleSubmit, formState } = useForm<LoginSchemaType>({
    resolver: zodResolver(loginSchema),
    defaultValues: demoLogin,
  });

  const onSubmit = (data: LoginSchemaType) => {
    login(data, {
      onSuccess: () => {
        navigate(LOGIN_REDIRECT_PATH, { replace: true });
      },
    });
  };

  return (
    <section className="text-foreground grid place-items-center">
      <div className="border-line flex min-h-78 w-full max-w-100 flex-col gap-5 rounded-xl border p-6">
        <h1 className="text-center text-2xl/8 font-semibold">Try the LMS dashboard</h1>
        <p className="text-muted-foreground text-sm">
          Local demo only. Use {demoLogin.email} and {demoLogin.password}.
          Sample details are filled in for you.
        </p>
        <Form.Root className="flex flex-col gap-5" onSubmit={handleSubmit(onSubmit)}>
          <Form.Field name="email" className="flex flex-col gap-2">
            <Form.Label className="text-sm leading-3.5 font-medium">Email</Form.Label>
            <Form.Control asChild>
              <input
                {...register('email')}
                className="border-input bg-main placeholder:text-muted-foreground h-8.5 w-full rounded-md border px-3"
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

          <Form.Field name="password" className="flex flex-col gap-2">
            <Form.Label className="text-sm leading-3.5 font-medium">Password</Form.Label>
            <div className="relative w-full">
              <Form.Control asChild>
                <input
                  {...register('password')}
                  className="border-input bg-main placeholder:text-muted-foreground h-8.5 w-full rounded-md border px-3 pr-10"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                />
              </Form.Control>
              <button
                className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 flex h-7 w-7 -translate-y-1/2 items-center justify-center transition-colors"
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
              disabled={isPending}
              className="bg-primary text-primary-foreground hover:bg-primary-hover h-8.5 w-full cursor-pointer rounded-md transition-colors disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPending ? 'Loading...' : 'Open demo'}
            </button>
          </Form.Submit>
        </Form.Root>
        {error && (
          <div className="border-error/50 bg-error/10 text-error rounded-md border p-3 text-xs">
            {error.message || 'Gagal masuk. Periksa email dan password Anda.'}
          </div>
        )}
      </div>
    </section>
  );
}
