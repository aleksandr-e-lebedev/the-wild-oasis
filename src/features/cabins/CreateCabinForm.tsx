import type { SubmitHandler, SubmitErrorHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';

import Form from '@/ui/Form';
import FormRow from '@/ui/FormRow';
import Input from '@/ui/Input';
import Button from '@/ui/Button';
import FileInput from '@/ui/FileInput';
import Textarea from '@/ui/Textarea';

import { useCreateCabin } from './useCreateCabin';

interface FormInputs {
  name: string;
  maxCapacity: number;
  regularPrice: number;
  discount: number;
  description: string;
  image: FileList; // new image
}

export interface CreateCabinFormProps {
  isModalForm?: boolean;
  onCloseModal?: () => void;
}

export default function CreateCabinForm(props: CreateCabinFormProps) {
  const { isModalForm, onCloseModal } = props;

  // Global Remote State
  const { createCabin, isCreating } = useCreateCabin({
    onSuccess: () => {
      reset();
      onCloseModal?.();
    },
  });

  // Local UI State
  const { register, handleSubmit, reset, getValues, formState } =
    useForm<FormInputs>();
  const { errors } = formState;

  const onSubmit: SubmitHandler<FormInputs> = (data) => {
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    createCabin({ ...data, image: data.image.item(0)! });
  };

  // The function is not needed. It is left as an example.
  const onError: SubmitErrorHandler<FormInputs> = (_errors) => {
    return;
  };

  return (
    <Form
      $variant={isModalForm ? 'modal' : 'regular'}
      // eslint-disable-next-line @typescript-eslint/no-misused-promises
      onSubmit={handleSubmit(onSubmit, onError)}
    >
      <FormRow label="Cabin name" htmlFor="name" error={errors.name?.message}>
        <Input
          type="text"
          id="name"
          disabled={isCreating}
          {...register('name', { required: 'This field is required' })}
        />
      </FormRow>

      <FormRow
        label="Maximum capacity"
        htmlFor="maxCapacity"
        error={errors.maxCapacity?.message}
      >
        <Input
          type="number"
          id="maxCapacity"
          disabled={isCreating}
          {...register('maxCapacity', {
            required: 'This field is required',
            min: { value: 1, message: 'Capacity should be at least 1' },
            valueAsNumber: true,
          })}
        />
      </FormRow>

      <FormRow
        label="Regular price"
        htmlFor="regularPrice"
        error={errors.regularPrice?.message}
      >
        <Input
          type="number"
          id="regularPrice"
          disabled={isCreating}
          {...register('regularPrice', {
            required: 'This field is required',
            min: { value: 1, message: 'Price should be at least 1' },
            valueAsNumber: true,
          })}
        />
      </FormRow>

      <FormRow
        label="Discount"
        htmlFor="discount"
        error={errors.discount?.message}
      >
        <Input
          type="number"
          id="discount"
          defaultValue={0}
          disabled={isCreating}
          {...register('discount', {
            required: 'This field is required',
            valueAsNumber: true,
            validate: (value) =>
              value <= getValues().regularPrice ||
              'Discount should be less than regular price',
          })}
        />
      </FormRow>

      <FormRow
        label="Description for website"
        htmlFor="description"
        error={errors.description?.message}
      >
        <Textarea
          id="description"
          defaultValue=""
          disabled={isCreating}
          {...register('description', { required: 'This field is required' })}
        />
      </FormRow>

      <FormRow label="Cabin photo" htmlFor="image">
        <FileInput
          id="image"
          accept="image/*"
          disabled={isCreating}
          {...register('image', {
            required: 'This field is required',
          })}
        />
      </FormRow>

      <FormRow>
        <Button
          type="reset"
          $variation="secondary"
          disabled={isCreating}
          // Why does the modal window close even without a click event handler?
          onClick={onCloseModal}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isCreating}>
          Create new cabin
        </Button>
      </FormRow>
    </Form>
  );
}
