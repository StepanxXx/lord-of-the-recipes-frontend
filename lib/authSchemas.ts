import * as Yup from 'yup';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i;

const email = Yup.string()
  .trim()
  .required('Email is required')
  .email('Enter a valid email')
  .matches(EMAIL_PATTERN, {
    message: 'Enter a valid email',
    excludeEmptyString: true,
  });

export const signInSchema = Yup.object({
  email,
  password: Yup.string().required('Password is required'),
});

export const signUpSchema = Yup.object({
  name: Yup.string()
    .trim()
    .required('Name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be at most 50 characters'),
  email,
  password: Yup.string()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters'),
});
