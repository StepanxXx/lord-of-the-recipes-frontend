'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { isCancel } from 'axios';
import { Form, Formik } from 'formik';
import toast from 'react-hot-toast';
import type { ObjectSchema } from 'yup';
import Button from '@/components/Button/Button';
import type { AuthResponse } from '@/lib/api/auth';
import { getApiErrorMessage } from '@/lib/api/errors';
import { startSession } from '@/lib/session';
import { useModalStore } from '@/lib/store/modalStore';
import css from './AuthForm.module.css';

interface AuthFormProps<T extends object> {
  initialValues: T;
  validationSchema: ObjectSchema<T>;
  submitLabel: string;
  onSubmit: (values: T, signal: AbortSignal) => Promise<AuthResponse>;
  children: ReactNode;
}

export default function AuthForm<T extends object>({
  initialValues,
  validationSchema,
  submitLabel,
  onSubmit,
  children,
}: AuthFormProps<T>) {
  const closeModal = useModalStore(state => state.closeModal);
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => () => controllerRef.current?.abort(), []);

  const handleSubmit = async (values: T) => {
    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      const session = await onSubmit(
        validationSchema.cast(values) as T,
        controller.signal
      );
      startSession(session);
      closeModal();
    } catch (error) {
      if (!isCancel(error)) {
        toast.error(getApiErrorMessage(error));
      }
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      validateOnChange={false}
      validateOnBlur={false}
      onSubmit={handleSubmit}
    >
      {({ values, isSubmitting }) => (
        <Form className={css.form} noValidate>
          <div className={css.fields}>{children}</div>
          <Button
            type="submit"
            variant={Object.values(values).every(Boolean) ? 'primary' : 'muted'}
            disabled={isSubmitting}
          >
            {submitLabel}
          </Button>
        </Form>
      )}
    </Formik>
  );
}
