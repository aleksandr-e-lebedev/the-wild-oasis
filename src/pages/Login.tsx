import styled from 'styled-components';

import Logo from '@/ui/Logo';
import Heading from '@/ui/Heading';
import LoginForm from '@/features/authentication/LoginForm';

const LoginLayout = styled.main`
  min-height: 100vh;

  display: grid;
  grid-template-columns: 48rem;
  justify-content: center;
  align-content: center;
  gap: 3.2rem;

  background-color: var(--color-grey-50);
`;

const LoginHeading = styled(Heading).attrs({ as: 'h4' })`
  text-align: center;
`;

export default function Login() {
  return (
    <LoginLayout>
      <Logo />
      <LoginHeading>Log in to your account</LoginHeading>
      <LoginForm />
    </LoginLayout>
  );
}
