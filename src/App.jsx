import { useState } from 'react';
import "../src/theme/lightTheme.css"
import "../src/theme/darkTheme.css"
import AppRoutes from './routes';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import 'animate.css';

function App() {
  return (
    <>
     <ToastContainer
  position="top-center"
  autoClose={2000}
  hideProgressBar={true}
  closeOnClick
  pauseOnHover
  draggable={false}
  toastClassName="custom-toast"
/>

      <AppRoutes />
    </>
  );
}

export default App;
