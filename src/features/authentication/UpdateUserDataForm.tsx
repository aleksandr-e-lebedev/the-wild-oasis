/* eslint-disable @typescript-eslint/no-non-null-assertion */
import { useForm } from 'react-hook-form';
import type { SubmitHandler } from 'react-hook-form';

import Form from '@/ui/Form';
import FormRow from '@/ui/FormRow';
import Input from '@/ui/Input';
import FileInput from '@/ui/FileInput';
import Button from '@/ui/Button';

import type { UserMetadata } from '@/services/apiAuth';

import { useUser } from './useUser';
import { useUpdateUser } from './useUpdateUser';

interface FormInputs {
  email: string;
  fullName: string;
  avatar: FileList | null;
}

export default function UpdateUserDataForm() {
  // Global Remote State
  const { user } = useUser();
  const { email } = user!;
  const { fullName } = user!.user_metadata as UserMetadata;

  // Global Remote State
  const { isUpdating, updateUser } = useUpdateUser();

  // Local UI State
  const { register, handleSubmit, reset, formState } = useForm<FormInputs>({
    mode: 'all', // Validation is triggered on both blur and change events.
    defaultValues: { email, fullName },
  });

  const fieldErrors = formState.errors;

  const onSubmit: SubmitHandler<FormInputs> = (data) => {
    const { fullName, avatar } = data;

    updateUser(
      { fullName, avatar: avatar?.item(0) },
      {
        onSuccess: () => {
          reset({ avatar: null });
        },
      },
    );
  };

  return (
    // eslint-disable-next-line @typescript-eslint/no-misused-promises
    <Form $variant="regular" onSubmit={handleSubmit(onSubmit)}>
      <FormRow label="Email address" htmlFor="email">
        <Input type="email" id="email" value={email} disabled />
      </FormRow>

      <FormRow
        label="Full name"
        htmlFor="fullName"
        error={fieldErrors.fullName?.message}
      >
        <Input
          type="text"
          id="fullName"
          disabled={isUpdating}
          {...register('fullName', { required: 'This field is required' })}
        />
      </FormRow>

      <FormRow label="Avatar image" htmlFor="avatar">
        <FileInput
          id="avatar"
          accept="image/*"
          disabled={isUpdating}
          {...register('avatar')}
        />
      </FormRow>

      <FormRow>
        <Button
          type="button" // We do not use type 'reset' because it clears inputs with no default values
          $variation="secondary"
          disabled={isUpdating}
          onClick={() => {
            reset(); // Clears input fields and errors. Also fill inputs with default values
          }}
        >
          Cancel
        </Button>

        <Button type="submit" disabled={isUpdating}>
          Update account
        </Button>
      </FormRow>
    </Form>
  );
}
