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
  const register = useAuthStore(state => state.register);
  const openModal = useAuthStore(state => state.openModal);

  return (
    <AuthModalContent
      title="Sign up"
      hint="I already have an account?"
      switchLabel="Sign in"
      onSwitch={() => openModal('signin')}
    >
      <Formik
        initialValues={{ name: '', email: '', password: '' }}
        validationSchema={signUpSchema}
        // Validate on submit only, as required by the spec
        validateOnChange={false}
        validateOnBlur={false}
        onSubmit={async (values, { setStatus, setSubmitting }) => {
          setStatus(undefined);
          try {
            // Send only strict fields expected by the backend registerSchema
            await register({
              name: values.name.trim(),
              email: values.email.trim().toLowerCase(),
              password: values.password,
            });
            toast.success('Account created successfully');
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
              Create
            </Button>
          </Form>
        )}
      </Formik>
    </AuthModalContent>
  );
}
