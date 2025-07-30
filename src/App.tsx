import { Toaster } from 'react-hot-toast';

import GlobalStyles from './styles/GlobalStyles';

export default function App() {
  return (
    <>
      {/* CSS Variables and CSS Reset */}
      <GlobalStyles />

      <h1>The Wild Oasis</h1>

      {/* React Notifications */}
      <Toaster
        position="top-center"
        gutter={12}
        containerStyle={{ margin: '8px' }}
        toastOptions={{
          success: {
            duration: 3_000,
          },
          error: {
            duration: 5_000,
          },
          style: {
            maxWidth: '500px',
            padding: '16px 24px',
            fontSize: '16px',
            color: 'var(--color-grey-700)',
            backgroundColor: 'var(--color-grey-0)',
          },
        }}
      />
    </>
  );
}
