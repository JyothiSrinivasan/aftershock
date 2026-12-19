import React from 'react';
import { createRoot } from 'react-dom/client';
import { JiraWorkspace } from './JiraWorkspace';
import { App } from './App';
import { ErrorBoundary } from './ErrorBoundary';
import './styles.css';

// Only skip the connectivity check in a top-level Vite development tab.
// Embedded Jira development sessions still use the real bridge.
const standalone = import.meta.env.DEV && window.self === window.top;
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>{standalone ? <App standalone /> : <JiraWorkspace />}</ErrorBoundary>
  </React.StrictMode>,
);
