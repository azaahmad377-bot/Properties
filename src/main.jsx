import { BrowserRouter } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import { StrictMode, Suspense } from 'react'
import { I18nextProvider } from 'react-i18next'
import { MyContextProvider } from "./context/MyContextProvider.jsx"
import App from './App.jsx'
import './index.css'
import i18n from './i18n'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <I18nextProvider i18n={i18n}>
      <Suspense fallback={<div>Loading...</div>}>
        <MyContextProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </MyContextProvider>
      </Suspense>
    </I18nextProvider>
  </StrictMode>,
)


