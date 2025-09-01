import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';

import { signup as signupApi } from '@/services/apiAuth';

interface Variables {
  fullName: string;
  email: string;
  password: string;
}

export function useSignup() {
  // Global Remote State
  const { isPending, mutate: signup } = useMutation({
    mutationFn: ({ fullName, email, password }: Variables) =>
      signupApi({ fullName, email, password }),
    onSuccess: (_data) => {
      toast.success(
        "Account successfully created! Please verify the new account from the user's email address.",
      );
    },
    onError: (_err) => {
      toast.error(
        'An error occurred when creating a new user. Please try again later.',
      );
    },
  });

  return { isPending, signup };
}
