import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

import App from './App.jsx';
import { BookmarkProvider } from './context/BookmarkProvider.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <BookmarkProvider>
      <App />
    </BookmarkProvider>
  </BrowserRouter>
);