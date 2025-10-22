import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx';
import { BrowserRouter, createBrowserRouter, Outlet, Route, RouterProvider, ScrollRestoration } from 'react-router-dom';
import { Provider} from 'react-redux';
import store from './Redux/store.js'
import PlayerContextProvider from './Context/PlayerContext.jsx';
import AlbumContextProvider from './Context/AlbumContext.jsx';
import Layout from './components/Layout.jsx';
import Albums from './Pages/Albums.jsx';
import DisplayAlbum from './Pages/DisplayAlbum.jsx';
import DisplaySong from './Pages/DisplaySong.jsx';
import Songs from './Pages/Songs.jsx';
import Artist from './Pages/Artist.jsx';
import Artists from './Pages/Artists.jsx';

const RouterLayout=()=>{
  return (
    <Layout>
       <ScrollRestoration/>
       <Outlet/>
    </Layout>
  )
}

const router=createBrowserRouter([
  {
    path:'/',
    element:<RouterLayout/>,
    children:[
      {path:'/', element:<App/>},
      {path:'/albums', element:<Albums/>},
      {path:'/album/:id', element:<DisplayAlbum/>},
      {path:'/songs', element:<Songs/>},
      {path:'/song/:id', element:<DisplaySong/>},
      {path:'/artist/:id', element:<Artist/>},
      {path:'/artists', element:<Artists/>},
    ]
  }
])


createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <PlayerContextProvider>
      <AlbumContextProvider>
         <RouterProvider router={router}/>
      </AlbumContextProvider>
    </PlayerContextProvider>
  </Provider>

  
)
