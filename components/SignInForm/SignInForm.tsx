'use client';

import { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import toast from 'react-hot-toast';
import { getApiErrorMessage } from '@/lib/api/errors';
import { useAuthStore } from '@/store/authStore';

const signInSchema = Yup.object({
  email: Yup.string()
    // Normalize email consistently with backend loginSchema
    .transform(value =>
      typeof value === 'string' ? value.trim().toLowerCase() : value
    )
    .email('Enter a valid email')
    .required('Email is required'),
  password: Yup.string().required('Password is required'),
});

export default function SignInForm() {
  const [showPassword, setShowPassword] = useState(false);
  const login = useAuthStore(state => state.login);
  const openModal = useAuthStore(state => state.openModal);

  return (
    <div>
      <h2>Sign in</h2>
      <Formik
        initialValues={{ email: '', password: '' }}
        validationSchema={signInSchema}
        onSubmit={async (values, { setSubmitting }) => {
          try {
            await login({
              email: values.email.trim().toLowerCase(),
              password: values.password,
            });
            toast.success('Welcome back');
          } catch (error) {
            toast.error(getApiErrorMessage(error));
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ isSubmitting }) => (
          <Form noValidate>
            <div>
              <label htmlFor="signin-email">Email</label>
              <Field
                id="signin-email"
                name="email"
                autoComplete="username"
                type="email"
                placeholder="Email"
              />
              <ErrorMessage name="email" component="p" />
            </div>

            <div>
              <label htmlFor="signin-password">Password</label>
              <Field
                id="signin-password"
                name="password"
                autoComplete="current-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(prev => !prev)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
              <ErrorMessage name="password" component="p" />
            </div>

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in...' : 'Sign in'}
            </button>
          </Form>
        )}
      </Formik>

      <p>
        Don&apos;t have an account?{' '}
        <button type="button" onClick={() => openModal('signup')}>
          Create an account
        </button>
      </p>
    </div>
  );
}
