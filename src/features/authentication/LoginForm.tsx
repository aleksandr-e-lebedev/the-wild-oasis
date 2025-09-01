import { useState } from 'react';

import Form from '@/ui/Form';
import FormRowVertical from '@/ui/FormRowVertical';
import Input from '@/ui/Input';
import Button from '@/ui/Button';
import SpinnerMini from '@/ui/SpinnerMini';

import { useLogin } from './useLogin';

export default function LoginForm() {
  // Global Remote State
  const { isPending, login } = useLogin();

  // Local UI State
  // Email and Password are pre-filled for demo purposes.
  const [email, setEmail] = useState('demo@example.com');
  const [password, setPassword] = useState('qwertyuiop');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!email || !password) return;

    login(
      { email, password },
      {
        onError: () => {
          setEmail('');
          setPassword('');
        },
      },
    );
  }

  return (
    <Form $variant="regular" onSubmit={handleSubmit}>
      <FormRowVertical label="Email address" htmlFor="email">
        <Input
          type="email"
          id="email"
          // This makes this form better for password managers
          autoComplete="username"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          disabled={isPending}
        />
      </FormRowVertical>

      <FormRowVertical label="Password" htmlFor="password">
        <Input
          type="password"
          id="password"
          // This makes this form better for password managers
          autoComplete="current-password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
          disabled={isPending}
        />
      </FormRowVertical>

      <FormRowVertical>
        <Button type="submit" $size="large" disabled={isPending}>
          {!isPending ? 'Log in' : <SpinnerMini />}
        </Button>
      </FormRowVertical>
    </Form>
  );
}
