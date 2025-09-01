import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';

import Form from '@/ui/Form';
import FormRow from '@/ui/FormRow';
import Input from '@/ui/Input';
import Button from '@/ui/Button';

import { useSignup } from './useSignup';

// Temp Mail - Disposable Temporary Email temp-mail.org

// Email regex: /\S+@\S+\.\S+/

interface FormInputs {
  fullName: string;
  email: string;
  password: string;
  passwordConfirm: string;
}

export default function SignupForm() {
  // Global Remote State
  const { isPending, signup } = useSignup();

  // Local UI State
  const { register, handleSubmit, reset, formState, getValues } =
    useForm<FormInputs>({
      mode: 'all', // Validation is triggered on both blur and change events.
    });

  const fieldErrors = formState.errors;

  const onSubmit: SubmitHandler<FormInputs> = (data) => {
    const { fullName, email, password } = data;

    signup(
      { fullName, email, password },
      {
        onSettled: () => {
          reset();
        },
      },
    );
  };

  return (
    // eslint-disable-next-line @typescript-eslint/no-misused-promises
    <Form $variant="regular" onSubmit={handleSubmit(onSubmit)}>
      <FormRow
        label="Full name"
        htmlFor="fullName"
        error={fieldErrors.fullName?.message}
      >
        <Input
          type="text"
          id="fullName"
          disabled={isPending}
          {...register('fullName', { required: 'This field is required' })}
        />
      </FormRow>

      <FormRow
        label="Email address"
        htmlFor="email"
        error={fieldErrors.email?.message}
      >
        <Input
          type="email"
          id="email"
          disabled={isPending}
          {...register('email', {
            required: 'This field is required',
            pattern: {
              value: /\S+@\S+\.\S+/,
              message: 'Please provide a valid email address',
            },
          })}
        />
      </FormRow>

      <FormRow
        label="Password (min 8 characters)"
        htmlFor="password"
        error={fieldErrors.password?.message}
      >
        <Input
          type="password"
          id="password"
          disabled={isPending}
          {...register('password', {
            required: 'This field is required',
            minLength: {
              value: 8,
              message: 'Password needs a minimum of 8 characters',
            },
          })}
        />
      </FormRow>

      <FormRow
        label="Repeat password"
        htmlFor="passwordConfirm"
        error={fieldErrors.passwordConfirm?.message}
      >
        <Input
          type="password"
          id="passwordConfirm"
          disabled={isPending}
          {...register('passwordConfirm', {
            required: 'This field is required',
            validate: (value) =>
              value === getValues().password || 'Passwords need to match',
          })}
        />
      </FormRow>

      <FormRow>
        <Button
          $variation="secondary"
          type="reset" // only clears input fields
          disabled={isPending}
          onClick={() => {
            reset(); // clears input fields and errors
          }}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isPending}>
          Create new user
        </Button>
      </FormRow>
    </Form>
  );
}
