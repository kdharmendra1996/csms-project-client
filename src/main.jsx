import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css';
import "../src/styles/global.css";
import App from './App.jsx'
import { Provider } from 'react-redux';
import store from './store/store.js';
import { DarkModeProvider } from './theme/DarkModeContext.jsx';
// import "./backend/aws-config.js"


createRoot(document.getElementById('root')).render(
  <StrictMode>
     <DarkModeProvider>
      <Provider store={store}>
    <App />
  </Provider>
     </DarkModeProvider>
   

  </StrictMode>,
)
