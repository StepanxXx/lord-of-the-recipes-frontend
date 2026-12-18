'use client';

import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import toast from 'react-hot-toast';
import AuthModalContent from '@/components/AuthModalContent/AuthModalContent';
import Button from '@/components/Button/Button';
import FormField from '@/components/FormField/FormField';
import { getApiErrorMessage } from '@/lib/api/errors';
import { useAuthStore } from '@/store/authStore';
import css from '@/components/AuthForm/AuthForm.module.css';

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
  const login = useAuthStore(state => state.login);
  const openModal = useAuthStore(state => state.openModal);

  return (
    <AuthModalContent
      title="Sign in"
      hint="Don't have an account?"
      switchLabel="Create an account"
      onSwitch={() => openModal('signup')}
    >
      <Formik
        initialValues={{ email: '', password: '' }}
        validationSchema={signInSchema}
        // Validate on submit only, as required by the spec
        validateOnChange={false}
        validateOnBlur={false}
        onSubmit={async (values, { setStatus, setSubmitting }) => {
          setStatus(undefined);
          try {
            await login({
              email: values.email.trim().toLowerCase(),
              password: values.password,
            });
            toast.success('Welcome back');
          } catch (error) {
            setStatus(getApiErrorMessage(error));
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ values, status, isValid, isSubmitting }) => (
          <Form className={css.form} noValidate>
            <div className={css.fields}>
              <FormField
                name="email"
                label="Email*"
                type="email"
                autoComplete="username"
              />
              <FormField
                name="password"
                label="Password"
                type="password"
                autoComplete="current-password"
              />
              {status && isValid && (
                <p className={css.error} role="alert">
                  {status}
                </p>
              )}
            </div>
            <Button
              type="submit"
              variant={
                Object.values(values).every(Boolean) ? 'primary' : 'muted'
              }
              disabled={isSubmitting}
            >
              Sign in
            </Button>
          </Form>
        )}
      </Formik>
    </AuthModalContent>
  );
}
