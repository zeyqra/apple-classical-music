import { createBrowserRouter } from 'react-router-dom'
import MainLayout from './MainLayout'
import Menubar from './components/Menubar'
import SideBar from './components/Sidebar'
import Header from './components/Header'
import Home from './pages/Home'
import Album from './pages/Album'
import Playlist from './pages/Playlist'
import Work from './pages/Work'
import Recording from './pages/Recording'
import Composer from './pages/Composer'
import Performer from './pages/Performer'
import LibraryAlbums from './pages/LibraryAlbums'
import LibraryTracks from './pages/LibraryTracks'

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout header={<Header />} menubar={<Menubar />} sidebar={<SideBar />} />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'album/:id',
        element: <Album />,
      },
      {
        path: 'playlist/:id',
        element: <Playlist />,
      },
      {
        path: '/work/:id',
        element: <Work />,
      },
      {
        path: '/recording/:id',
        element: <Recording />,
      },
      {
        path: '/composer/:id',
        element: <Composer />,
      },
      {
        path: '/performer/:id',
        element: <Performer />,
      },
      {
        path: '/library/albums',
        element: <LibraryAlbums />,
      },
      {
        path: '/library/tracks',
        element: <LibraryTracks />,
      },
    ],
  },
])

export default router
