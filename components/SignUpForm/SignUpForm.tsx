'use client';

import { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import toast from 'react-hot-toast';
import { getApiErrorMessage } from '@/lib/api/errors';
import { useAuthStore } from '@/store/authStore';

const signUpSchema = Yup.object({
  name: Yup.string()
    // Trim before length checks to match backend Zod validation
    .transform(value => (typeof value === 'string' ? value.trim() : value))
    .min(2, 'Name must be at least 2 characters long')
    .max(50, 'Name must be at most 50 characters long')
    .required('Name is required'),
  email: Yup.string()
    .transform(value =>
      typeof value === 'string' ? value.trim().toLowerCase() : value
    )
    .email('Enter a valid email')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters long')
    .required('Password is required'),
});

export default function SignUpForm() {
  const [showPassword, setShowPassword] = useState(false);
  const register = useAuthStore(state => state.register);
  const openModal = useAuthStore(state => state.openModal);

  return (
    <div>
      <h2>Sign up</h2>
      <Formik
        initialValues={{ name: '', email: '', password: '' }}
        validationSchema={signUpSchema}
        onSubmit={async (values, { setSubmitting }) => {
          try {
            // Send only strict fields expected by the backend registerSchema
            await register({
              name: values.name.trim(),
              email: values.email.trim().toLowerCase(),
              password: values.password,
            });
            toast.success('Account created successfully');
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
              <label htmlFor="signup-name">Name</label>
              <Field
                id="signup-name"
                name="name"
                autoComplete="name"
                type="text"
                placeholder="Name"
              />
              <ErrorMessage name="name" component="p" />
            </div>

            <div>
              <label htmlFor="signup-email">Email</label>
              <Field
                id="signup-email"
                name="email"
                autoComplete="email"
                type="email"
                placeholder="Email"
              />
              <ErrorMessage name="email" component="p" />
            </div>

            <div>
              <label htmlFor="signup-password">Password</label>
              <Field
                id="signup-password"
                name="password"
                autoComplete="new-password"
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
              {isSubmitting ? 'Signing up...' : 'Sign up'}
            </button>
          </Form>
        )}
      </Formik>

      <p>
        Already have an account?{' '}
        <button type="button" onClick={() => openModal('signin')}>
          Sign in
        </button>
      </p>
    </div>
  );
}
