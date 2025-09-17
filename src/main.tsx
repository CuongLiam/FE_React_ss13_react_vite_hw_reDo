import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './components/ep7/App.css'
// import App from './components/ep1/App'
// import App from './components/ep2/App'
// import App from './components/ep3/App'
// import App from './components/ep4/App'
// import App from './components/ep5/App'
// import App from './components/ep6/App'
import App from './components/ep7/App'
// import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <App greets='Hello everynone'/> */}
    <App/>
  </StrictMode>,
)
