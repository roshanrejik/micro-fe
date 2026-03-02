import React, { Suspense } from 'react';
import ErrorBoundary from './ErrorBoundary'; // Import the boundary

const RemoteButton = React.lazy(() => import('remoteApp/Button'));

function App() {
  return (
    <div>
      <h1>Host Application</h1>
      {/* Wrap only the Remote parts in the ErrorBoundary */}
      <ErrorBoundary>
        <Suspense fallback={<div>Loading Remote Button...</div>}>
          <RemoteButton />
        </Suspense>
      </ErrorBoundary>

      <p>This part of the Host still works even if the Remote is down!</p>
    </div>
  );
}

export default App;
