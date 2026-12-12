import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource-variable/public-sans';
import '@fontsource-variable/source-serif-4/standard.css';
import './index.css';
import AcademicProfile from './pages/AcademicProfile';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <AcademicProfile />
  </React.StrictMode>
);
