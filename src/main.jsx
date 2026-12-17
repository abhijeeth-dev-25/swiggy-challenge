import React from 'react';
import { createRoot } from 'react-dom/client';
import Baseline from './Baseline.jsx';
import Demo from './menu/Demo.jsx';
const original = new URLSearchParams(location.search).get('view') === 'original';
document.documentElement.classList.toggle('md-demo', !original);
createRoot(document.getElementById('root')).render(original ? <Baseline /> : <Demo />);
