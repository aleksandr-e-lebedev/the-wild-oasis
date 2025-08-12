import { useForm } from 'react-hook-form';

import Spinner from '@/ui/Spinner';
import Form from '@/ui/Form';
import FormRow from '@/ui/FormRow';
import Input from '@/ui/Input';

interface FieldValues {
  minBookingLength: number;
  maxBookingLength: number;
  maxGuestsPerBooking: number;
  breakfastPrice: number;
}

export default function UpdateSettingsForm() {
  // Global Remote State Management
  const isLoading = false;
  const error = null;
  const settings = {
    minBookingLength: 3,
    maxBookingLength: 90,
    maxGuestsPerBooking: 8,
    breakfastPrice: 15,
  };

  // Global Remote State Management
  const isUpdating = false;
  const updateSettings = () => {};

  // Local UI State Management
  const { register, formState, getValues } = useForm<FieldValues>({
    // mode: 'onBlur',
    // https://react-hook-form.com/docs/useform
    // https://react-hook-form.com/docs/useform/register
    // https://stackoverflow.com/questions/66758855/react-hook-form-validation-not-working-when-using-onblur-mode
    mode: 'all', // Validation is triggered on both blur and change events.
    values: settings,
  });

  const fieldErrors = formState.errors;

  function handleUpdate(e: React.FocusEvent<HTMLInputElement>) {
    const fieldName = e.target.name as keyof FieldValues;
    const fieldValue = getValues(fieldName);

    if (fieldErrors[fieldName]) return;

    updateSettings();
  }

  if (isLoading) return <Spinner />;

  return (
    <Form $variant="regular">
      <FormRow
        label="Minimum nights/booking"
        htmlFor="min-nights"
        error={fieldErrors.minBookingLength?.message}
      >
        <Input
          type="number"
          id="min-nights"
          {...register('minBookingLength', {
            valueAsNumber: true,
            required: 'This field is required',
            min: {
              value: 1,
              message: 'Minimum nights/booking should be at least 1',
            },
            disabled: isUpdating,
            onBlur: handleUpdate,
          })}
        />
      </FormRow>

      <FormRow
        label="Maximum nights/booking"
        htmlFor="max-nights"
        error={fieldErrors.maxBookingLength?.message}
      >
        <Input
          type="number"
          id="max-nights"
          {...register('maxBookingLength', {
            valueAsNumber: true,
            required: 'This field is required',
            min: {
              value: 1,
              message: 'Maximum nights/booking should be at least 1',
            },
            disabled: isUpdating,
            onBlur: handleUpdate,
          })}
        />
      </FormRow>

      <FormRow
        label="Maximum guests/booking"
        htmlFor="max-guests"
        error={fieldErrors.maxGuestsPerBooking?.message}
      >
        <Input
          type="number"
          id="max-guests"
          {...register('maxGuestsPerBooking', {
            valueAsNumber: true,
            required: 'This field is required',
            min: {
              value: 1,
              message: 'Maximum guests/booking should be at least 1',
            },
            disabled: isUpdating,
            onBlur: handleUpdate,
          })}
        />
      </FormRow>

      <FormRow
        label="Breakfast price"
        htmlFor="breakfast-price"
        error={fieldErrors.breakfastPrice?.message}
      >
        <Input
          type="number"
          id="breakfast-price"
          {...register('breakfastPrice', {
            valueAsNumber: true,
            required: 'This field is required',
            min: {
              value: 1,
              message: 'Breakfast price should be at least 1',
            },
            disabled: isUpdating,
            onBlur: handleUpdate,
          })}
        />
      </FormRow>
    </Form>
  );
}
