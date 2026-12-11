import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from "react-router-dom";
import './index.css';
import Top from './Top.jsx';
import Header from './Header.jsx';
import Footer from './Footer.jsx';

createRoot(document.getElementById("root")).render(
  <StrictMode>
   <BrowserRouter>
    <Header />
    <Top />
    <Footer />
   </BrowserRouter>
  </StrictMode>
);
