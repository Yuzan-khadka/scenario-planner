import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { QueryProvider } from './providers/QueryProvider.tsx';
import 'remixicon/fonts/remixicon.css';
import { Toaster } from "sonner";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
     <Toaster richColors position="top-right" />
    <QueryProvider>
    <App />
    </QueryProvider>
  </StrictMode>,
)
