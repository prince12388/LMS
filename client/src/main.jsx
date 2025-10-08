import React from 'react';
import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';
import './index.css';
import App from './App.jsx';
import { AppContextProvider } from './context/AppContext.jsx';
import { BrowserRouter } from 'react-router-dom';
import {ClerkProvider} from '@clerk/clerk-react'


// Import your Publishable Key
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY


function MissingKey() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      fontFamily: 'sans-serif',
      color: '#0c0101ff',
      background: '#fff8f8'
    }}>
      <h1>Configuration Error</h1>
      <p>Missing Clerk Publishable Key.</p>
      <p>Please set <code>VITE_CLERK_PUBLISHABLE_KEY</code> in your .env file.</p>
    </div>
  );
}




const root = document.getElementById('root');
createRoot(root).render(
  <StrictMode>
    {PUBLISHABLE_KEY ? (
      <BrowserRouter>
          <ClerkProvider publishableKey={PUBLISHABLE_KEY} afterSignOutUrl='/'>
            <AppContextProvider>
              <App />
            </AppContextProvider>
          </ClerkProvider>
      </BrowserRouter>
    ) : (
      <MissingKey />
    )}
  </StrictMode>
);
