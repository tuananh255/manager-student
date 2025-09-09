import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import './index.css'
import App from './App.jsx'
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { HelmetProvider } from "react-helmet-async";
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </BrowserRouter>,
)
