'use client';

import { signUp } from '@/lib/api/auth';
import type { SignUpValues } from '@/types/auth';
import { signUpSchema } from '@/lib/authSchemas';
import AuthForm from '@/components/AuthForm/AuthForm';
import FormField from '@/components/FormField/FormField';

const INITIAL_VALUES: SignUpValues = { name: '', email: '', password: '' };

export default function SignUpForm() {
  return (
    <AuthForm
      initialValues={INITIAL_VALUES}
      validationSchema={signUpSchema}
      submitLabel="Create"
      onSubmit={signUp}
    >
      <FormField name="name" label="Name*" autoComplete="name" />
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
        autoComplete="new-password"
      />
    </AuthForm>
  );
}
