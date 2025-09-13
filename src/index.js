import React from 'react';
import ReactDOM from 'react-dom';
import EvolutionSimulator from './components/EvolutionSimulator';
import './index.css';

const rootElement = document.getElementById('root');

ReactDOM.render(
  <React.StrictMode>
    <EvolutionSimulator />
  </React.StrictMode>,
  rootElement
);