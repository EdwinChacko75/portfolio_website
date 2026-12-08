import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import 'bootstrap/dist/css/bootstrap.min.css'; // Bootstrap CSS
import './styles/main.css'; // Custom CSS
import { applyDarkMode, readSavedDarkMode } from './theme';

applyDarkMode(readSavedDarkMode());

ReactDOM.render(<App />, document.getElementById('root'));
