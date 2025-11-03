import { ToastContainer } from 'react-toastify';
import { Suspense } from 'react';
import { SkeletonData } from '../shared/ui/SkeletonData';
import { AppRouter } from './providers/router';

function App() {
  return (
      <Suspense fallback={<SkeletonData columns={3} rows={10} />}>
           <AppRouter />
          <ToastContainer
              position="top-right"
              autoClose={2000}
              newestOnTop={false}
              closeOnClick
              pauseOnHover
              theme="light"
          />
      </Suspense>
  );
}

export default App;
