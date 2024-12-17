import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom';
import { Provider, useStore } from 'react-redux';
import store from './Redux/store.js'
import PlayerContextProvider from './Context/PlayerContext.jsx';
import AlbumContextProvider from './Context/AlbumContext.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <PlayerContextProvider>
        <AlbumContextProvider>
        <Provider store={store}>
          <App/>
        </Provider>
        </AlbumContextProvider>
        
      </PlayerContextProvider>
       
    </BrowserRouter>
    
  </StrictMode>,
)


