import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Playlists from './pages/Playlists';
import CreatePlaylist from './pages/CreatePlaylist';
import PlaylistDetails from './pages/PlaylistDetails';
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/callback" element={<Login />} />
        <Route
          path="/playlists"
          element={
            <PrivateRoute>
              <Playlists />
            </PrivateRoute>
          }
        />
        <Route
          path="/create"
          element={
            <PrivateRoute>
              <CreatePlaylist />
            </PrivateRoute>
          }
        />
        <Route
          path="/playlist/:id"
          element={
            <PrivateRoute>
              <PlaylistDetails />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
