import { createRoot } from 'react-dom/client'
import { ClerkProvider } from '@clerk/clerk-react'
import App from './App'
import './styles.css'

const key = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY
createRoot(document.getElementById('root')!).render(
  key
    ? <ClerkProvider publishableKey={key}><App /></ClerkProvider>
    : <main><p>Add VITE_CLERK_PUBLISHABLE_KEY to your environment variables, then redeploy.</p></main>,
)
