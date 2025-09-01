import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';

import Form from '@/ui/Form';
import FormRow from '@/ui/FormRow';
import Input from '@/ui/Input';
import Button from '@/ui/Button';

import { useUpdateUser } from './useUpdateUser';

interface FormInputs {
  password: string;
  passwordConfirm: string;
}

export default function UpdatePasswordForm() {
  // Global Remote State
  const { isUpdating, updateUser } = useUpdateUser();

  // Local UI State
  const { register, handleSubmit, reset, formState, getValues } =
    useForm<FormInputs>();

  const fieldErrors = formState.errors;

  const onSubmit: SubmitHandler<FormInputs> = (data) => {
    const { password } = data;

    updateUser(
      { password },
      {
        onSuccess: () => {
          reset();
        },
      },
    );
  };

  return (
    // eslint-disable-next-line @typescript-eslint/no-misused-promises
    <Form $variant="regular" onSubmit={handleSubmit(onSubmit)}>
      <FormRow
        label="New password (min 8 chars)"
        htmlFor="password"
        error={fieldErrors.password?.message}
      >
        <Input
          type="password"
          id="password"
          autoComplete="current-password"
          disabled={isUpdating}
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
        label="Confirm password"
        htmlFor="passwordConfirm"
        error={fieldErrors.passwordConfirm?.message}
      >
        <Input
          type="password"
          id="passwordConfirm"
          autoComplete="new-password"
          disabled={isUpdating}
          {...register('passwordConfirm', {
            required: 'This field is required',
            validate: (value) =>
              getValues().password === value || 'Passwords need to match',
          })}
        />
      </FormRow>

      <FormRow>
        <Button
          type="reset"
          $variation="secondary"
          onClick={() => {
            reset(); // clears input fields and errors
          }}
          disabled={isUpdating}
        >
          Cancel
        </Button>

        <Button type="submit" disabled={isUpdating}>
          Update password
        </Button>
      </FormRow>
    </Form>
  );
}
