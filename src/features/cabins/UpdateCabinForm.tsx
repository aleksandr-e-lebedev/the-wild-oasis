import type { SubmitHandler, SubmitErrorHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';

import Form from '@/ui/Form';
import FormRow from '@/ui/FormRow';
import Input from '@/ui/Input';
import Button from '@/ui/Button';
import FileInput from '@/ui/FileInput';
import Textarea from '@/ui/Textarea';

import type { Cabin } from '@/services/apiCabins';
import { useUpdateCabin } from './useUpdateCabin';

interface FormInputs {
  name: string;
  maxCapacity: number;
  regularPrice: number;
  discount: number;
  description: string;
  image: FileList | string; // new image | existing image
}

export interface UpdateCabinFormProps {
  isModalForm?: boolean;
  cabinToUpdate: Cabin;
  onCloseModal?: () => void;
}

export default function UpdateCabinForm(props: UpdateCabinFormProps) {
  const { isModalForm, cabinToUpdate, onCloseModal } = props;

  // Global Remote State
  const { updateCabin, isUpdating } = useUpdateCabin({
    onSuccess: () => {
      reset();
      onCloseModal?.();
    },
  });

  // Local UI State
  const { register, handleSubmit, reset, getValues, formState } =
    useForm<FormInputs>({
      defaultValues: cabinToUpdate,
    });
  const { errors } = formState;

  const onSubmit: SubmitHandler<FormInputs> = (data) => {
    const image =
      // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
      data.image instanceof FileList ? data.image.item(0)! : data.image;

    updateCabin({
      id: cabinToUpdate.id,
      created_at: cabinToUpdate.created_at,
      ...data,
      image,
    });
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
          disabled={isUpdating}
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
          disabled={isUpdating}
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
          disabled={isUpdating}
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
          disabled={isUpdating}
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
          disabled={isUpdating}
          {...register('description', { required: 'This field is required' })}
        />
      </FormRow>

      <FormRow label="Cabin photo" htmlFor="image">
        <FileInput
          id="image"
          accept="image/*"
          disabled={isUpdating}
          {...register('image', {
            // required: 'This field is required',
          })}
        />
      </FormRow>

      <FormRow>
        <Button
          type="reset"
          $variation="secondary"
          disabled={isUpdating}
          onClick={onCloseModal}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isUpdating}>
          Update cabin
        </Button>
      </FormRow>
    </Form>
  );
}
