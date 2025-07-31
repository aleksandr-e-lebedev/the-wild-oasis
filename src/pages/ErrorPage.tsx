import { useNavigate, useRouteError, isRouteErrorResponse } from 'react-router';
import styled from 'styled-components';

import Heading from '@/ui/Heading';
import Button from '@/ui/Button';

import { useMoveBack } from '@/hooks';

const StyledErrorPage = styled.main`
  height: 100vh;
  padding: 4.8rem;

  display: flex;
  justify-content: center;
  align-items: center;

  background-color: var(--color-grey-50);
`;

const Box = styled.div`
  flex: 0 1 96rem;
  padding: 4.8rem;

  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);

  text-align: center;
  background-color: var(--color-grey-0);

  & h1 {
    margin-bottom: 3.2rem;
  }

  & p {
    margin-bottom: 3.2rem;
    font-family: 'Sono';
    color: var(--color-grey-500);
  }
`;

export default function ErrorPage() {
  // Global UI/Navigation State
  const error = useRouteError();
  const navigate = useNavigate();
  const moveBack = useMoveBack();

  const isRouteError = isRouteErrorResponse(error);

  let errorMessage = '';

  if (isRouteError) {
    errorMessage = error.statusText;
  } else if (error instanceof Error) {
    errorMessage = error.message;
  }

  if (isRouteError && error.status === 404) {
    return (
      <StyledErrorPage>
        <Box>
          <Heading as="h1">
            The page you are looking for could not be found 😢
          </Heading>
          <Button $size="large" onClick={moveBack}>
            &larr; Go back
          </Button>
        </Box>
      </StyledErrorPage>
    );
  }

  return (
    <StyledErrorPage>
      <Box>
        <Heading as="h1">Something went wrong 🧐</Heading>
        <p>{errorMessage}</p>
        <Button
          $size="large"
          onClick={() => {
            void navigate('/', { replace: true });
          }}
        >
          Try again
        </Button>
      </Box>
    </StyledErrorPage>
  );
}
