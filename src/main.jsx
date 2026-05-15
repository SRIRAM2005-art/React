import React from 'react';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, createBrowserRouter, RouterProvider} from 'react-router-dom';

import './index.css'
// import App from './App.jsx';
import Navi from './Navi.jsx';
import Controlled from './Controlled.jsx'; 
import ErrorHandling from './ErrorHandling.jsx';
import Form from './Form.jsx';
import MultiForm from './MultiForm.jsx';
import Validation from './Validation.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* <Form />
   <Controlled /> 
<ErrorHandling />
<MultiForm/> */}
<Validation/>
  </React.StrictMode>,
   <BrowserRouter>
    
{/* <Navi />     */}

</BrowserRouter>

)
