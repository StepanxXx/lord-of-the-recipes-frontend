'use client';

import { signIn } from '@/lib/api/auth';
import type { SignInValues } from '@/types/auth';
import { signInSchema } from '@/lib/authSchemas';
import AuthForm from '@/components/AuthForm/AuthForm';
import FormField from '@/components/FormField/FormField';

const INITIAL_VALUES: SignInValues = { email: '', password: '' };

export default function SignInForm() {
  return (
    <AuthForm
      initialValues={INITIAL_VALUES}
      validationSchema={signInSchema}
      submitLabel="Sign in"
      onSubmit={signIn}
    >
      <FormField
        name="email"
        label="Email*"
        type="email"
        autoComplete="email"
      />
      <FormField
        name="password"
        label="Password"
        type="password"
        autoComplete="current-password"
      />
    </AuthForm>
  );
}
