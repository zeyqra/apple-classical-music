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
import LibraryAlbums from './pages/LinraryAlbums'
import LibraryTracks from './pages/LibraryTracks'
import FavouriteAlbums from './pages/FavouriteAlbums'
import FavouritePlaylists from './pages/FavouritePlaylists'
import FavouriteTracks from './pages/FavouriteTracks'
import FavouritePerformers from './pages/FavouritePerformers'
import FavouriteComposers from './pages/FavouriteComposers'
import FavouriteRecordings from './pages/FavouriteRecordings'
import FavouriteWorks from './pages/FavouriteWorks'
import CreatedPlaylists from './pages/CreatedPlaylists'
import Search from './pages/Search'
import Browse from './pages/Browse'
import BrowseList from './pages/BrowseList'
import Instrument from './pages/instrument'
import RequireAuth from './components/RequireAuth'

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <MainLayout
        header={<Header />}
        menubar={<Menubar />}
        sidebar={<SideBar />}
      />
    ),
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
        element: (
          <RequireAuth>
            <LibraryAlbums />
          </RequireAuth>
        ),
      },
      {
        path: '/library/tracks',
        element: (
          <RequireAuth>
            <LibraryTracks />
          </RequireAuth>
        ),
      },
      {
        path: '/favourite/albums',
        element: (
          <RequireAuth>
            <FavouriteAlbums />
          </RequireAuth>
        ),
      },
      {
        path: '/favourite/playlists',
        element: (
          <RequireAuth>
            <FavouritePlaylists />
          </RequireAuth>
        ),
      },
      {
        path: '/favourite/tracks',
        element: (
          <RequireAuth>
            <FavouriteTracks />
          </RequireAuth>
        ),
      },
      {
        path: '/favourite/performers',
        element: (
          <RequireAuth>
            <FavouritePerformers />
          </RequireAuth>
        ),
      },
      {
        path: '/favourite/recordings',
        element: (
          <RequireAuth>
            <FavouriteRecordings />
          </RequireAuth>
        ),
      },
      {
        path: '/favourite/works',
        element: (
          <RequireAuth>
            <FavouriteWorks />
          </RequireAuth>
        ),
      },
      {
        path: '/favourite/composers',
        element: (
          <RequireAuth>
            <FavouriteComposers />
          </RequireAuth>
        ),
      },
      {
        path: '/create/playlists',
        element: (
          <RequireAuth>
            <CreatedPlaylists />
          </RequireAuth>
        ),
      },
      {
        path: '/search',
        element: <Search />,
      },
      {
        path: '/browse',
        element: <Browse />,
      },
      {
        path: '/browse/composers',
        element: <BrowseList />,
      },
      {
        path: '/browse/conductors',
        element: <BrowseList />,
      },
      {
        path: '/browse/orchestras',
        element: <BrowseList />,
      },
      {
        path: '/browse/soloists',
        element: <BrowseList />,
      },
      {
        path: '/browse/ensembles',
        element: <BrowseList />,
      },
      {
        path: '/browse/choirs',
        element: <BrowseList />,
      },
      {
        path: '/browse/instrument/:role',
        element: <Instrument />,
      },
    ],
  },
])

export default router
